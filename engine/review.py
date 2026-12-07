"""Deke's weekly approval (approval_mode "deke", Denis 2026-10-31).

  send(week)   Saturday: upload previews, post the plan to dekesharon.com, email Deke the private link.
  tick()       Run often (Task Scheduler + the daily watchdog). For each week waiting on Deke:
                 - he answered          -> schedule everything he approved, drop what he skipped
                 - deadline passed      -> no answer counts as yes, schedule everything
                 - Sunday morning, quiet -> one reminder email
  python engine/review.py tick | send <monday>

Skipped items are marked skipped_by_deke in the bank and never offered again.
Every outcome is emailed to Denis; failures exit non-zero so the watchdog turns red.
"""
import datetime, html, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import CONFIG, TZ, BATCHES, LIVE, DRY, now, load_bank, save_bank, send_email, site_api, postiz_upload, site_week, deke_inbox, tag

PLATFORM_NAMES = {"instagram": "Instagram", "facebook": "Facebook", "youtube": "YouTube Shorts",
                  "tiktok": "TikTok", "linkedin": "LinkedIn", "threads": "Threads"}


def _meta_path(week):
    return os.path.join(BATCHES, week, "batch.json")


def _load(week):
    meta = json.load(open(_meta_path(week), encoding="utf-8"))
    manifest = json.load(open(os.path.join(BATCHES, week, "manifest.json"), encoding="utf-8"))
    return meta, manifest


def _save_meta(week, meta):
    json.dump(meta, open(_meta_path(week), "w", encoding="utf-8"), indent=1)


def deadline_for(week):
    monday = datetime.date.fromisoformat(week)
    return datetime.datetime.combine(monday - datetime.timedelta(days=1), datetime.time(21, 0), TZ)


def send(week):
    meta, manifest = _load(week)
    bank = {i["id"]: i for i in load_bank()["items"]}
    items = []
    for item_id in meta["items"]:
        it = bank[item_id]
        rows = [r for r in manifest["items"] if r["engineItem"] == item_id]
        first = min(rows, key=lambda r: r["scheduledAtISO"])
        when = datetime.datetime.fromisoformat(first["scheduledAtISO"].replace("Z", "+00:00")).astimezone(TZ)
        entry = {"id": item_id, "lane": it["lane"], "when": when.strftime("%a %b %d"),
                 "platforms": [PLATFORM_NAMES.get(r["platform"], r["platform"]) for r in rows],
                 "sourceNote": it.get("sourceNote", "")}
        if it.get("needs_deke"):
            entry["sourceNote"] = ("ONLY POSTS IF YOU TAP APPROVE (students can be heard). " + entry["sourceNote"]).strip()
        if it["lane"] == "reel":
            entry["title"] = it["copy"]["ytTitle"]
            entry["caption"] = it["copy"]["caption"]
            if not it.get("previewUrl"):
                it["previewUrl"] = postiz_upload(it["media"])
                if it.get("cover") and os.path.exists(it["cover"]):
                    it["posterUrl"] = postiz_upload(it["cover"])
            entry["videoUrl"] = it["previewUrl"]
            if it.get("posterUrl"):
                entry["posterUrl"] = it["posterUrl"]
        else:
            body = it["text"]["facebook"]
            entry["title"] = body.split("\n")[0][:110]
            entry["caption"] = body
        items.append(entry)
    # keep preview URLs so a re-send does not upload again
    full = load_bank()
    for b in full["items"]:
        if b["id"] in bank and bank[b["id"]].get("previewUrl"):
            b["previewUrl"] = bank[b["id"]]["previewUrl"]
            if bank[b["id"]].get("posterUrl"):
                b["posterUrl"] = bank[b["id"]]["posterUrl"]
    save_bank(full)

    import newsletter
    nl_item = newsletter.weekly_item(week)
    if nl_item:
        items.append(nl_item)
    # An extra batch (e.g. clips added mid-week) can carry its own deadline, intro and subject in batch.json.
    deadline = datetime.datetime.fromisoformat(meta["deadline_override"]) if meta.get("deadline_override") else deadline_for(week)
    res = site_api("POST", "/api/content-review", {"week": site_week(week), "deadline": deadline.isoformat(), "items": items})
    url = res["url"]
    meta.update(status="awaiting_deke", review_url=url, sent_to_deke=now().isoformat(timespec="minutes"),
                deadline=deadline.isoformat())
    _save_meta(week, meta)

    reels = sum(1 for i in items if i["lane"] == "reel")
    texts = sum(1 for i in items if i["lane"] == "text")
    monday = datetime.date.fromisoformat(week)
    body = (
        "<div style='font-family:system-ui,Arial;font-size:16px;max-width:560px;line-height:1.5'>"
        "<p>Hi Deke,</p>"
        + (f"<p>{html.escape(meta['intro'])}</p>" if meta.get("intro") else
           f"<p>Here is next week on your channels (week of {monday:%B %d}): {reels} videos and {texts} text posts, "
           "all built from your own videos and words.</p>")
        + f"<p><a href='{html.escape(url)}' style='display:inline-block;background:#d97706;color:#fff;padding:12px 20px;"
        f"border-radius:6px;text-decoration:none;font-weight:600'>{html.escape(meta.get('button') or 'Review next week')}</a></p>"
        "<p>Tap Approve or Skip on each one. It takes about three minutes, and it works on your phone. "
        "Anything you skip never posts, and you can add a note if you want more of something.</p>"
        + ("<p>Your newsletter, One Voice, is on the same page. It only goes out if you tap "
           "<b>Approve and send</b> on it.</p>" if nl_item else "")
        + (f"<p>{html.escape(meta['silence_line'])}</p>" if meta.get("silence_line") else
           f"<p>If I don't hear back by {deadline.strftime('%A at %I %p').replace(' 0', ' ')}, "
           + ("the posts go out as planned and the newsletter waits.</p>" if nl_item else "everything goes out as planned.</p>"))
        + "<p>Denis</p></div>"
    )
    send_email(tag(meta.get("subject") or f"Next week on your channels: {reels} videos, {texts} posts to approve"), body,
               to=deke_inbox(), reply_to=CONFIG["alert_email"], bcc=CONFIG["alert_email"] if LIVE else None,
               sender=CONFIG["review_from"])
    print(f"SENT {week} to {deke_inbox()}: {url.split('?')[0]}")


def _remind(week, meta):
    deadline = datetime.datetime.fromisoformat(meta["deadline"])
    body = (
        "<div style='font-family:system-ui,Arial;font-size:16px;max-width:560px;line-height:1.5'>"
        "<p>Hi Deke, a quick reminder: next week's posts are waiting for your OK.</p>"
        f"<p><a href='{html.escape(meta['review_url'])}'>Review next week</a></p>"
        f"<p>If there is no answer by {deadline.strftime('%A at %I %p').replace(' 0', ' ')}, it all goes out as planned.</p>"
        "<p>Denis</p></div>")
    send_email(tag("Reminder: next week's posts are waiting for your OK"), body, to=deke_inbox(),
               reply_to=CONFIG["alert_email"], sender=CONFIG["review_from"])
    meta["reminded"] = now().isoformat(timespec="minutes")
    _save_meta(week, meta)
    print(f"REMINDED Deke about {week}")


def finalize(week, meta, answer):
    import batch
    decisions = (answer or {}).get("decisions") or {}
    skipped = [k for k, v in decisions.items() if v == "skip"]
    bank = load_bank()
    # needs_deke items (e.g. students on camera) only post on an explicit Approve; silence holds them back.
    held = [i["id"] for i in bank["items"] if i["id"] in meta["items"] and i.get("needs_deke")
            and i["id"] not in skipped and decisions.get(i["id"]) != "approve"]
    mpath = os.path.join(BATCHES, week, "manifest.json")
    manifest = json.load(open(mpath, encoding="utf-8"))
    manifest["items"] = [r for r in manifest["items"] if r["engineItem"] not in skipped and r["engineItem"] not in held]
    json.dump(manifest, open(mpath, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    for it in bank["items"]:
        if it["id"] in skipped:
            it["status"] = "skipped_by_deke"
        elif it["id"] in held:
            it["status"] = "rendered"  # back in the bank, offered again on a later review page
            it.pop("week", None)
    save_bank(bank)
    meta["items"] = [i for i in meta["items"] if i not in skipped and i not in held]
    meta["deke_answer"] = {"skipped": skipped, "held_no_approve": held, "note": (answer or {}).get("note"),
                           "submittedAt": (answer or {}).get("submittedAt"),
                           "silence_counted_as_yes": not decisions,
                           "partial_answer": bool((answer or {}).get("draft"))}
    _save_meta(week, meta)
    try:
        import newsletter
        # The newsletter goes out only on an Approve he sent (a saved tap alone never mails subscribers).
        nl_line = newsletter.schedule_for_week(week, decisions.get("newsletter") if (answer or {}).get("submittedAt") else None)
    except Exception as e:
        nl_line = f"One Voice scheduling FAILED: {e}"
    if nl_line:
        meta["newsletter"] = nl_line
        _save_meta(week, meta)
    if manifest["items"] and not LIVE:
        # Not live: prove what WOULD be scheduled with the publisher's dry run, schedule nothing.
        code, dry, tail = batch.run_publisher(mpath, dry=True)
        meta["status"] = "dry_finalized" if code == 0 else "dry_finalize_failed"
        meta["would_schedule"] = [f"{r['local']} {r['platform']}: {r['text'][:60]}" for r in manifest["items"]]
        _save_meta(week, meta)
        if code != 0:
            raise RuntimeError(f"Postiz dry run failed at finalize: {tail[-400:]}")
    elif manifest["items"]:
        batch.publish(week)  # raises SystemExit on failure; status becomes scheduled
    else:
        meta["status"] = "all_skipped"
        _save_meta(week, meta)
    partial = bool((answer or {}).get("draft"))
    how = ("Deke did not press Send; the posts he tapped Skip on were held back, the rest went out as planned"
           if partial else "Deke answered" if decisions else
           "No answer by the deadline, so everything went out" + (" except the items that need his Approve" if held else ""))
    note = (answer or {}).get("note")
    lines = "".join(f"<li>{html.escape(r['local'])} . {r['platform']} . {html.escape(r['text'][:80])}</li>" for r in manifest["items"])
    verb = "scheduled" if LIVE else "would be scheduled (nothing was sent to Postiz)"
    send_email(tag(f"Deke week of {week}: {len(manifest['items'])} posts {'scheduled' if LIVE else 'would post'}, {len(skipped)} skipped"),
               f"<div style='font-family:system-ui,Arial'><p><b>{how}.</b></p>"
               f"<p>{len(manifest['items'])} posts {verb}. Skipped by Deke: {', '.join(skipped) or 'none'}."
               + (f" Held back, need his Approve: {', '.join(held)}." if held else "") + f"</p><ul>{lines}</ul>"
               + (f"<p>Deke's note: <i>{html.escape(note)}</i></p>" if note else "")
               + (f"<p><b>Newsletter:</b> {html.escape(nl_line)}</p>" if nl_line else "") + "</div>")
    print(f"FINALIZED {week}: {len(manifest['items'])} posts, skipped {skipped}")


def tick(force_remind=False, force_finalize=False):
    # Stand-alone One Voice issues (e.g. Issue 0) have their own switch, newsletter_live,
    # so they run even while the social engine is paused.
    try:
        import newsletter
        for line in newsletter.tick_standalone():
            print(line)
    except Exception as e:
        send_email(tag("One Voice: stand-alone issue check FAILED"), f"<pre>{html.escape(str(e))[:1500]}</pre>")
    if not LIVE and not DRY:
        print("engine not live (config live=false): review step paused, nothing sent to Deke")
        return
    failures = []
    for week in sorted(os.listdir(BATCHES)):
        if not os.path.exists(_meta_path(week)):
            continue
        meta = json.load(open(_meta_path(week), encoding="utf-8"))
        if meta.get("status") == "send_failed":
            try:
                send(week)
                continue
            except Exception as e:
                failures.append(f"{week}: still cannot send to Deke: {e}")
                continue
        if meta.get("status") != "awaiting_deke":
            continue
        try:
            answer = site_api("GET", f"/api/content-review?week={site_week(week)}")
            deadline = datetime.datetime.fromisoformat(meta["deadline"])
            if answer.get("submittedAt"):
                # A Skip tapped after Send (saved, not re-sent) still holds that post back; a later
                # Approve does not count until he presses Send again.
                if (answer.get("savedAt") or "") > answer["submittedAt"]:
                    late = {k: v for k, v in (answer.get("draftDecisions") or {}).items() if v == "skip"}
                    answer = {**answer, "decisions": {**(answer.get("decisions") or {}), **late}}
                finalize(week, meta, answer)
            elif now() >= deadline or force_finalize:
                # Taps saved as he went but never sent (draft): only his Skips count, because a skip can only
                # hold a post back. A draft Approve never posts anything (Denis's bcc'd copy shares the link),
                # and the newsletter never comes from a draft. Unanswered posts follow silence-is-yes.
                draft = answer.get("draftDecisions") or {}
                skips = {k: v for k, v in draft.items() if v == "skip" and k != "newsletter"}
                partial = {"decisions": skips, "note": answer.get("draftNote"), "submittedAt": None, "draft": True}
                finalize(week, meta, partial if (skips or answer.get("draftNote")) else None)
            elif (now() >= deadline - datetime.timedelta(hours=14) or force_remind) and not meta.get("reminded"):
                _remind(week, meta)
        except SystemExit as e:
            failures.append(f"{week}: {e.code}")
        except Exception as e:
            failures.append(f"{week}: {e}")
    if failures:
        raise RuntimeError("review tick failed: " + " | ".join(failures))


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "tick":
        tick()
    elif len(sys.argv) >= 3 and sys.argv[1] == "send":
        send(sys.argv[2])
    else:
        raise SystemExit(__doc__)
