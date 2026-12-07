import { NextRequest, NextResponse } from 'next/server'
import {
  WEEK_RE,
  engineAuthorized,
  getReview,
  newToken,
  saveReview,
  type Review,
  type ReviewItem,
} from '@/lib/content-review'
import { validateDraft } from '@/lib/newsletter/one-voice'

/**
 * Engine-only endpoints (Bearer ENGINE_REVIEW_SECRET).
 *
 * POST /api/content-review   { week, deadline, items[] }  -> { url }
 *   Creates or replaces next week's plan. Refuses to replace a plan Deke has
 *   already answered unless force:true.
 * GET  /api/content-review?week=YYYY-MM-DD                -> { decisions, note, submittedAt, savedAt }
 *      + draftDecisions, draftNote = taps saved as he went (a draft; only decisions + submittedAt were sent)
 */

export async function POST(request: NextRequest) {
  if (!engineAuthorized(request.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const body = (await request.json().catch(() => null)) as
    | { week?: string; deadline?: string; items?: ReviewItem[]; force?: boolean; explicit?: boolean; heading?: string; intro?: string }
    | null
  if (!body || !body.week || !WEEK_RE.test(body.week) || !Array.isArray(body.items) || !body.deadline) {
    return NextResponse.json({ error: 'week (YYYY-MM-DD), deadline and items[] are required' }, { status: 400 })
  }
  if (body.items.length === 0 || body.items.length > 30) {
    return NextResponse.json({ error: 'items must hold 1 to 30 posts' }, { status: 400 })
  }
  for (const item of body.items) {
    if (item.lane !== 'newsletter') continue
    const { errors } = validateDraft(item.newsletter)
    if (errors.length) {
      return NextResponse.json({ error: `Newsletter item ${item.id} failed the One Voice rules`, errors }, { status: 400 })
    }
  }
  const existing = await getReview(body.week)
  if (existing?.submittedAt && !body.force) {
    return NextResponse.json({ error: 'Deke already answered this week; pass force:true to replace' }, { status: 409 })
  }
  // Taps Deke saved as he went (not yet sent) survive a re-post, but only for posts that did not change,
  // so an answer never carries over to a different video or caption. force wipes everything (the
  // stand-alone newsletter relies on that so a tap on Denis's preview copy never counts).
  const before = new Map((existing?.items ?? []).map((i) => [i.id, JSON.stringify(i)]))
  const kept =
    existing?.draftDecisions && !body.force
      ? Object.fromEntries(
          Object.entries(existing.draftDecisions).filter(([id]) =>
            body.items!.some((i) => i.id === id && before.get(id) === JSON.stringify(i)),
          ),
        )
      : {}
  const keep = Object.keys(kept).length > 0
  const review: Review = {
    week: body.week,
    token: existing?.token ?? newToken(),
    items: body.items,
    deadline: body.deadline,
    ...(body.explicit ? { explicit: true, heading: body.heading?.slice(0, 120), intro: body.intro?.slice(0, 600) } : {}),
    createdAt: new Date().toISOString(),
    decisions: null,
    note: null,
    submittedAt: null,
    draftDecisions: keep ? kept : null,
    draftNote: keep ? existing!.draftNote ?? null : null,
    savedAt: keep ? existing!.savedAt ?? null : null,
  }
  await saveReview(review)
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://dekesharon.com'
  return NextResponse.json({ url: `${base}/content-review/${review.week}?t=${review.token}` })
}

export async function GET(request: NextRequest) {
  if (!engineAuthorized(request.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const week = request.nextUrl.searchParams.get('week') ?? ''
  if (!WEEK_RE.test(week)) {
    return NextResponse.json({ error: 'week=YYYY-MM-DD is required' }, { status: 400 })
  }
  const review = await getReview(week)
  if (!review) return NextResponse.json({ error: 'No plan for that week' }, { status: 404 })
  return NextResponse.json({
    decisions: review.decisions,
    note: review.note,
    submittedAt: review.submittedAt,
    draftDecisions: review.draftDecisions ?? null,
    draftNote: review.draftNote ?? null,
    savedAt: review.savedAt ?? null,
  })
}
