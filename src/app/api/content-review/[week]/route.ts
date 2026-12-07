import { NextRequest, NextResponse } from 'next/server'
import { WEEK_RE, getReviewRaw, saveReviewIf, tokensMatch, type Decision, type Review } from '@/lib/content-review'

/**
 * POST /api/content-review/<week>  { token, decisions: { [itemId]: "approve" | "skip" }, note?, final?, createdAt?, seq? }
 * Deke's answers from the review page. The private link's token is the only key.
 * He can change his answers until the engine schedules the week.
 *
 * final: false = the page saving each tap as he goes, into draftDecisions/draftNote only. The sent
 * answer (decisions, note, submittedAt) is never touched by an autosave, so a tap never counts as sent.
 * final missing or true = "Send my answers": every post must have an answer, sets decisions + submittedAt.
 * (Deke 2026-12-06: he approved some clips, stopped partway, and nothing was kept.)
 *
 * Every write is a compare-and-swap on the stored JSON, so two tabs (or a tab and an engine re-post)
 * can never wipe each other's work; seq (the page's clock) drops a draft save that arrives late.
 */
type Body = {
  token?: string
  decisions?: Record<string, string>
  note?: string
  final?: boolean
  createdAt?: string
  seq?: number
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ week: string }> }) {
  const { week } = await params
  if (!WEEK_RE.test(week)) return NextResponse.json({ error: 'Bad week' }, { status: 400 })
  const body = (await request.json().catch(() => null)) as Body | null

  for (let attempt = 0; attempt < 5; attempt++) {
    const raw = await getReviewRaw(week)
    const review = raw ? (JSON.parse(raw) as Review) : null
    if (!review || !body?.token || !tokensMatch(body.token, review.token)) {
      return NextResponse.json({ error: 'This link is not valid. Ask Denis for a new one.' }, { status: 403 })
    }
    // A tab opened before the engine re-posted this page must not write its old answers back.
    if (body.createdAt && body.createdAt !== review.createdAt) {
      return NextResponse.json({ error: 'This page was updated. Reload it to see the latest posts.', stale: true }, { status: 409 })
    }

    const ids = new Set(review.items.map((i) => i.id))
    const decisions: Record<string, Decision> = {}
    for (const [id, value] of Object.entries(body.decisions ?? {})) {
      if (ids.has(id) && (value === 'approve' || value === 'skip')) decisions[id] = value
    }
    const final = body.final !== false
    if (final && Object.keys(decisions).length !== ids.size) {
      return NextResponse.json({ error: 'Choose Approve or Skip for every post.' }, { status: 400 })
    }
    const seq = typeof body.seq === 'number' && Number.isFinite(body.seq) ? body.seq : null
    if (!final && seq !== null && review.draftSeq != null && seq < review.draftSeq) {
      return NextResponse.json({ ok: true, ignored: 'older than the last save' })
    }

    const stamp = new Date().toISOString()
    const note = typeof body.note === 'string' ? body.note.slice(0, 2000) : null
    review.draftDecisions = decisions
    review.draftNote = note
    review.draftSeq = seq ?? review.draftSeq ?? null
    review.savedAt = stamp
    if (final) {
      review.decisions = decisions
      review.note = note
      review.submittedAt = stamp
    }
    if (await saveReviewIf(review, raw!)) {
      return NextResponse.json({ ok: true, submittedAt: review.submittedAt, savedAt: review.savedAt })
    }
  }
  return NextResponse.json({ error: 'Busy saving. Tap again.' }, { status: 503 })
}
