import { randomBytes, timingSafeEqual } from 'crypto'
import { prisma } from '@/lib/db'
import type { OneVoiceDraft } from '@/lib/newsletter/one-voice'

/**
 * Weekly content review for Deke. The content engine on Denis's machine posts
 * next week's plan here on Saturday; Deke opens a private link and taps
 * Approve or Skip per post; the engine reads his answers back on Sunday.
 *
 * Stored in AgentMemory (agentId "content-review", key = the week's Monday)
 * so no schema change is needed.
 */

const AGENT = 'content-review'

export type ReviewItem = {
  id: string
  /** newsletter = a One Voice issue: it goes out ONLY on an explicit Approve (Denis, 2026-11-15). */
  lane: 'reel' | 'text' | 'newsletter'
  when: string // "Tue Nov 10"
  platforms: string[]
  title: string
  caption: string
  videoUrl?: string
  posterUrl?: string
  sourceNote?: string
  newsletter?: OneVoiceDraft
}

export type Decision = 'approve' | 'skip'

export type Review = {
  week: string
  token: string
  items: ReviewItem[]
  deadline: string // ISO, when silence counts as yes (ignored when explicit)
  /** explicit = a one-off pack: nothing posts without Approve, no deadline line (Denis, 2026-11-15). */
  explicit?: boolean
  heading?: string
  intro?: string
  createdAt: string
  decisions: Record<string, Decision> | null
  note: string | null
  submittedAt: string | null
  /**
   * Taps saved as he goes, before (or after) pressing Send (Deke 2026-12-06 lost a half-done review).
   * A DRAFT only: decisions/note/submittedAt above are what he sent, and only those post anything.
   * At the deadline the engine honours draft Skips (they only hold posts back), never draft Approves,
   * and the newsletter is never taken from the draft (Denis's bcc'd copy uses the same link).
   */
  draftDecisions?: Record<string, Decision> | null
  draftNote?: string | null
  /** Client clock of the newest draft save, so an older save landing late never overwrites a newer one. */
  draftSeq?: number | null
  savedAt?: string | null
}

// Real weeks are the Monday date; dry runs use dry-<date> so they never touch a real week.
export const WEEK_RE = /^(dry-)?\d{4}-\d{2}-\d{2}$/

export function newToken(): string {
  return randomBytes(24).toString('base64url')
}

export function tokensMatch(a: string, b: string): boolean {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export function engineAuthorized(header: string | null): boolean {
  const secret = process.env.ENGINE_REVIEW_SECRET
  if (!secret || !header) return false
  return tokensMatch(header, `Bearer ${secret}`)
}

export async function getReview(week: string): Promise<Review | null> {
  const row = await prisma.agentMemory.findUnique({
    where: { agentId_key: { agentId: AGENT, key: week } },
  })
  return row ? (JSON.parse(row.value) as Review) : null
}

export async function saveReview(review: Review): Promise<void> {
  const value = JSON.stringify(review)
  await prisma.agentMemory.upsert({
    where: { agentId_key: { agentId: AGENT, key: review.week } },
    create: { agentId: AGENT, key: review.week, memoryType: 'context', value },
    update: { value },
  })
}

/** The stored JSON as is, for a compare-and-swap save. */
export async function getReviewRaw(week: string): Promise<string | null> {
  const row = await prisma.agentMemory.findUnique({
    where: { agentId_key: { agentId: AGENT, key: week } },
  })
  return row ? row.value : null
}

/** Saves only if nobody wrote since `previous` was read (two tabs, or an engine re-post). */
export async function saveReviewIf(review: Review, previous: string): Promise<boolean> {
  const res = await prisma.agentMemory.updateMany({
    where: { agentId: AGENT, key: review.week, value: previous },
    data: { value: JSON.stringify(review) },
  })
  return res.count === 1
}
