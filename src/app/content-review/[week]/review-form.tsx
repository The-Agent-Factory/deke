'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import type { Decision, ReviewItem } from '@/lib/content-review'

type Props = {
  week: string
  token: string
  items: ReviewItem[]
  /** Rendered One Voice email per newsletter item id. */
  newsletterHtml?: Record<string, string>
  initialDecisions: Record<string, Decision> | null
  initialNote: string | null
  submittedAt: string | null
  /** When the engine posted this page; sent with every save so an outdated tab cannot overwrite a re-post. */
  createdAt?: string
}

export function ReviewForm({ week, token, items, newsletterHtml = {}, initialDecisions, initialNote, submittedAt, createdAt }: Props) {
  const [decisions, setDecisions] = useState<Record<string, Decision>>(initialDecisions ?? {})
  const [note, setNote] = useState(initialNote ?? '')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>(submittedAt ? 'sent' : 'idle')
  const [error, setError] = useState('')
  const [sentOnce, setSentOnce] = useState(Boolean(submittedAt))
  // Every tap is saved straight away (final: false), so a half-done review is never lost.
  const [autosave, setAutosave] = useState<'idle' | 'saving' | 'saved' | 'error' | 'stale'>('idle')
  const dirty = useRef(false)
  const pending = useRef<{ decisions: Record<string, Decision>; note: string } | null>(null)
  const inFlight = useRef<Promise<void> | null>(null)
  const noteRef = useRef(note)
  noteRef.current = note
  const decisionsRef = useRef(decisions)
  decisionsRef.current = decisions

  const post = (payload: { decisions: Record<string, Decision>; note: string }, final: boolean, keepalive = false) =>
    fetch(`/api/content-review/${week}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // seq = when this save was made; the server drops a draft save older than one it already has.
      body: JSON.stringify({ token, ...payload, final, createdAt, seq: Date.now() }),
      keepalive,
    })

  const flush = () => {
    if (inFlight.current) return inFlight.current
    inFlight.current = (async () => {
      let result: 'saved' | 'error' | 'stale' = 'saved'
      while (pending.current) {
        const payload = pending.current
        pending.current = null
        setAutosave('saving')
        try {
          const res = await post(payload, false, true)
          result = res.ok ? 'saved' : res.status === 409 ? 'stale' : 'error'
        } catch {
          result = 'error'
        }
      }
      inFlight.current = null
      setAutosave(result)
    })()
    return inFlight.current
  }

  // Closing the tab on a phone often skips blur: send the latest note and taps on the way out.
  useEffect(() => {
    const out = () => {
      if (!dirty.current && noteRef.current === (initialNote ?? '')) return
      void post({ decisions: decisionsRef.current, note: noteRef.current }, false, true)
    }
    window.addEventListener('pagehide', out)
    return () => window.removeEventListener('pagehide', out)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveSoon = (d: Record<string, Decision>, n: string) => {
    pending.current = { decisions: d, note: n }
    void flush()
  }

  // Send waits for any tap still saving, so the two never overwrite each other.
  const settle = async () => {
    while (inFlight.current) await inFlight.current
  }

  useEffect(() => {
    if (!dirty.current) return
    saveSoon(decisions, note)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decisions])

  const answered = items.filter((i) => decisions[i.id]).length
  const allAnswered = answered === items.length
  // The newsletter needs its own tap (Denis, 2026-11-15), so "approve the rest" leaves it alone.
  const postsLeft = items.some((i) => i.lane !== 'newsletter' && !decisions[i.id])

  const choose = (id: string, d: Decision) => {
    dirty.current = true
    setDecisions((prev) => ({ ...prev, [id]: d }))
    if (state === 'sent') setState('idle')
  }

  const approveRest = () => {
    dirty.current = true
    setDecisions((prev) => ({
      ...prev,
      ...Object.fromEntries(items.filter((i) => i.lane !== 'newsletter' && !prev[i.id]).map((i) => [i.id, 'approve' as const])),
    }))
  }

  const send = async () => {
    setState('sending')
    setError('')
    try {
      await settle()
      const res = await post({ decisions, note }, true)
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || `Could not save (${res.status})`)
      setSentOnce(true)
      setState('sent')
    } catch (e) {
      setState('error')
      setError(e instanceof Error ? e.message : 'Could not save. Try again.')
    }
  }

  return (
    <div className="mt-8 grid gap-6">
      {items.map((item, n) => {
        const d = decisions[item.id]
        const isNewsletter = item.lane === 'newsletter'
        const kind = isNewsletter ? 'Newsletter' : item.lane === 'reel' ? 'Video' : 'Text post'
        return (
          <section
            key={item.id}
            className={`rounded-lg border p-4 ${d === 'skip' ? 'border-neutral-300 bg-neutral-50 opacity-70' : d === 'approve' ? 'border-emerald-300' : isNewsletter ? 'border-amber-400' : 'border-neutral-200'}`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {n + 1}. {kind} . {item.when} . {item.platforms.join(', ')}
            </p>
            <h2 className="mt-1 text-lg font-semibold">{item.title}</h2>
            {item.videoUrl ? (
              <video
                className="mt-3 w-full max-w-xs rounded-md bg-black"
                src={item.videoUrl}
                poster={item.posterUrl}
                controls
                playsInline
                preload="none"
              />
            ) : null}
            {isNewsletter ? (
              <>
                <p className="mt-1 text-sm text-neutral-600">Inbox preview: {item.caption}</p>
                {newsletterHtml[item.id] ? (
                  <iframe
                    title={`Newsletter: ${item.title}`}
                    srcDoc={newsletterHtml[item.id]}
                    sandbox=""
                    className="mt-3 h-[1250px] w-full rounded-md border border-neutral-200 bg-white"
                  />
                ) : null}
                {item.newsletter?.sources?.length ? (
                  <details className="mt-3 text-sm text-neutral-600">
                    <summary className="cursor-pointer font-semibold">Where every line comes from</summary>
                    <ul className="mt-2 list-disc pl-5">
                      {item.newsletter.sources.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
                <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
                  This one only goes out if you tap Approve and then Send my answers. If you tap Hold, or
                  don&apos;t send, it waits.
                </p>
              </>
            ) : (
              <p className="mt-3 whitespace-pre-line text-neutral-800">{item.caption}</p>
            )}
            {item.sourceNote ? <p className="mt-2 text-xs text-neutral-500">From: {item.sourceNote}</p> : null}
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => choose(item.id, 'approve')}
                disabled={state === 'sending'}
                aria-pressed={d === 'approve'}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold ${d === 'approve' ? 'bg-emerald-600 text-white' : 'border border-emerald-600 text-emerald-700'}`}
              >
                <Check className="h-4 w-4" /> {isNewsletter ? 'Approve and send' : 'Approve'}
              </button>
              <button
                type="button"
                onClick={() => choose(item.id, 'skip')}
                disabled={state === 'sending'}
                aria-pressed={d === 'skip'}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold ${d === 'skip' ? 'bg-neutral-700 text-white' : 'border border-neutral-400 text-neutral-700'}`}
              >
                <X className="h-4 w-4" /> {isNewsletter ? 'Hold' : 'Skip'}
              </button>
            </div>
          </section>
        )
      })}

      <label className="grid gap-2" htmlFor="review-note">
        <span className="text-sm font-semibold">Anything to tell Denis? (optional)</span>
        <textarea
          id="review-note"
          value={note}
          onChange={(e) => {
            setNote(e.target.value)
            if (state === 'sent') setState('idle')
          }}
          onBlur={() => {
            if (note !== (initialNote ?? '') || dirty.current) {
              dirty.current = true
              saveSoon(decisions, note)
            }
          }}
          rows={3}
          className="rounded-md border border-neutral-300 p-3"
          placeholder="More like number 2, please."
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        {postsLeft ? (
          <button type="button" onClick={approveRest} className="rounded-md border border-neutral-400 px-4 py-2 text-sm font-semibold">
            Approve all the rest
          </button>
        ) : null}
        <button
          type="button"
          onClick={send}
          disabled={!allAnswered || state === 'sending'}
          className="rounded-md bg-amber-600 px-5 py-2.5 font-semibold text-white disabled:opacity-40"
        >
          {state === 'sending' ? 'Sending...' : 'Send my answers'}
        </button>
        <span className="text-sm text-neutral-600">
          {answered} of {items.length} answered
          {autosave === 'saving' ? ' . saving...' : autosave === 'saved' ? ' . saved as you go' : ''}
        </span>
      </div>
      {state === 'sent' ? (
        <p className="rounded-md bg-emerald-50 p-3 text-emerald-800">
          Saved. Thank you! You can change your answers here until the week is scheduled.
        </p>
      ) : null}
      {state === 'error' ? <p className="rounded-md bg-red-50 p-3 text-red-700">{error}</p> : null}
      {autosave === 'saved' && state !== 'sent' && !allAnswered ? (
        <p className="text-sm text-neutral-600">
          Your answers so far are saved. You can stop and come back to this link any time.
        </p>
      ) : null}
      {sentOnce && state !== 'sent' && state !== 'sending' ? (
        <p className="rounded-md bg-amber-50 p-3 text-amber-900">
          You changed something after sending. Press Send my answers again so Denis gets the change.
        </p>
      ) : null}
      {autosave === 'stale' ? (
        <p className="rounded-md bg-amber-50 p-3 text-amber-900">
          This page was updated since you opened it. Reload it to see the latest posts before answering.
        </p>
      ) : null}
      {autosave === 'error' ? (
        <p className="rounded-md bg-red-50 p-3 text-red-700">Your last tap did not save. Check the connection and tap again.</p>
      ) : null}
    </div>
  )
}
