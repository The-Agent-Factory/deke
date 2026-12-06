"""Plan extra reels on chosen dates (the days the regular Tue/Thu/Sat plan leaves empty) and send them to Deke's
review page like a normal week. Added 2026-12-06 (Denis: get the new Dropbox clips out, Carnegie Hall + school).

  python engine/plan_extra.py <key> --deadline 2026-12-08T21:00 --item <bank id>=<YYYY-MM-DD> [...] [--send]

<key> (YYYY-MM-DD) is the batch folder and the review page key. Use a date no batch or bank item has used, e.g. the
first post date; the weekly run only plans Mondays, so a non-Monday key never collides with it.
Without --send it only writes the manifest and runs the Postiz dry run. With --send it posts the review page and
emails Deke. review.tick() then schedules what he approves (silence = yes, except needs_deke items, which need an
explicit Approve) once the deadline passes.
"""
import argparse, datetime, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import TZ, BATCHES, now, load_bank, save_bank
import batch

# Extra days post later than the regular slots so the morning review tick (9:00) always runs before them.
EXTRA_POSTS = [["youtube", "11:00"], ["instagram", "12:00"], ["facebook", "12:00"], ["tiktok", "16:00"]]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("key")
    ap.add_argument("--deadline", required=True, help="local Toronto time, e.g. 2026-12-08T21:00")
    ap.add_argument("--item", action="append", required=True, help="bank id=YYYY-MM-DD")
    ap.add_argument("--intro")
    ap.add_argument("--subject")
    ap.add_argument("--button")
    ap.add_argument("--silence-line", dest="silence_line")
    ap.add_argument("--send", action="store_true")
    a = ap.parse_args()

    datetime.date.fromisoformat(a.key)  # YYYY-MM-DD: the site's review key format
    folder = os.path.join(BATCHES, a.key)
    meta_p = os.path.join(folder, "batch.json")
    if os.path.exists(meta_p):
        batch.die(f"{a.key} already has a batch; pick another key or release it first")
    deadline = datetime.datetime.fromisoformat(a.deadline).replace(tzinfo=TZ)
    if deadline <= now() + datetime.timedelta(hours=2):
        batch.die(f"deadline {deadline:%a %b %d %H:%M} is not far enough ahead")

    bank = load_bank()
    by_id = {i["id"]: i for i in bank["items"]}
    if any(i.get("week") == a.key for i in bank["items"]):
        batch.die(f"{a.key} is already a week key in the bank; pick a key no batch has used")
    ids = [spec.split("=")[0] for spec in a.item]
    if len(ids) != len(set(ids)):
        batch.die("the same item is listed twice")
    rows, chosen = [], []
    for spec in a.item:
        item_id, day = spec.split("=")
        it = by_id.get(item_id) or batch.die(f"{item_id} is not in the bank")
        if it["lane"] != "reel" or it["status"] != "rendered" or it.get("week"):
            batch.die(f"{item_id} is not a free rendered reel (lane {it['lane']}, status {it['status']}, week {it.get('week')})")
        if not os.path.exists(it["media"]):
            batch.die(f"{item_id}: render missing at {it['media']}")
        if it.get("skool_only"):
            batch.die(f"{item_id} is Skool only")
        if (it.get("notBefore") and day < it["notBefore"]) or (it.get("notAfter") and day > it["notAfter"]):
            batch.die(f"{item_id} may not post on {day} (window {it.get('notBefore')} to {it.get('notAfter')})")
        d = datetime.date.fromisoformat(day)
        first, _ = batch.slot_time(d, 0, min(h for _, h in EXTRA_POSTS))
        if first <= deadline + datetime.timedelta(hours=1):
            batch.die(f"{item_id} posts {first:%a %b %d %H:%M}, too close to the {deadline:%a %H:%M} deadline")
        rows += batch.manifest_rows(it, EXTRA_POSTS, d, 0)
        chosen.append(it)

    os.makedirs(folder, exist_ok=True)
    manifest = os.path.join(folder, "manifest.json")
    json.dump({"packDate": a.key, "items": rows}, open(manifest, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    code, dry, tail = batch.run_publisher(manifest, dry=True)
    json.dump(dry or {"raw": tail}, open(os.path.join(folder, "dryrun.json"), "w", encoding="utf-8"), indent=1)
    for r in rows:
        print(f"  {r['local']}  {r['platform']:<9} {r['engineItem']}")
    if code != 0:
        batch.die(f"Postiz dry run failed, nothing sent:\n{tail}")
    print(f"dry run ok: {len(rows)} posts, {len(chosen)} reels")
    if not a.send:
        return

    for it in chosen:
        it["week"] = a.key
        it["status"] = "planned"
    save_bank(bank)
    first = min(datetime.datetime.fromisoformat(r["scheduledAtISO"].replace("Z", "+00:00")) for r in rows).astimezone(TZ)
    meta = {"week": a.key, "status": "awaiting_go", "kind": "extra", "planned": now().isoformat(timespec="minutes"),
            "first_post_local": first.isoformat(), "items": [i["id"] for i in chosen], "posts": len(rows),
            "short_slots": [], "deadline_override": deadline.isoformat()}
    for k in ("intro", "subject", "button", "silence_line"):
        if getattr(a, k):
            meta[k] = getattr(a, k)
    json.dump(meta, open(meta_p, "w", encoding="utf-8"), indent=1)
    import review
    try:
        review.send(a.key)
    except Exception as e:
        # review.tick() retries send_failed batches; the reels stay reserved for this batch meanwhile
        meta.update(status="send_failed", send_error=str(e)[:500])
        json.dump(meta, open(meta_p, "w", encoding="utf-8"), indent=1)
        batch.die(f"planned {a.key} but could not send it to Deke (the next review tick retries): {e}")


if __name__ == "__main__":
    main()
