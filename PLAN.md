# Deke: Plan
**Last updated:** 2026-12-07
**Status:** active

## 2026-12-07: SKOOL MEMBER ANSWERS READ (614 members), ENGAGEMENT PLAN FOR DEKE

- **Denis asked:** (1) does the Skool content need adjusting, (2) how to make the Skool engaged with Deke as the star and how to guide him. Source `total-vocal-skool/community_members.csv` (Dec 7 export, 614 rows; it contains every row of the older `deke/community_members.csv`, Dec 3, 481 rows).
- **Findings (606 answered, keyword count after reading all):** 52% barbershop, about 35% lead a group, 12% teachers. Asks: own voice 29%, arrangements 14%, connect 11%, directing 11%, just watching 11%, blend 8%, learn to arrange 8%, warm-ups 7%. 133 joined Dec 3 to 7 (92 on Dec 4 to 5), almost all women's barbershop (SingUnited, Harmony Inc); 5 name Mo Field; Jeanette (ex Region 31 SUI president) says Deke became SingUnited's ambassador (UNVERIFIED, ask Deke). Join times come in approval batches. Likely spam: Yuki and Demitri (Dec 3). 5 paying rows, $1,323 LTV.
- **Recommendation on the page:** re-label the classroom into 4 doors (Your voice, Your group, Arranging, Music library), voicing tags on arrangements, a "fresh music for your chorus" series; Deke's part = Monday "Deke answers" (3 member questions by voice memo, about 10 min/week), 3 replies on Wednesdays, a monthly live alternating guest and member hot seat; Denis runs the welcome thread, regional threads, Friday spotlight. Metric: members posting/commenting per week. Directors tier (parked Oct 22) flagged as a later decision only. WhatsApp draft to Deke on the page, NOT sent.
- **Page (private Artifact, republish here):** https://claude.ai/artifact/LeL6eUQYAAKjMJBdavxmQH (source `total-vocal-skool/member-insights-2026-12-07/index.html`).
- **Deke approval page built (Denis: "the new design to be approved by Deke and the weekly schedule, don't overwhelm him on busy days"):** https://claude.ai/artifact/9eo8aNG8pgtuyh3L8XSWbi (source `total-vocal-skool/skool-redesign-2026-12/index.html`, Deke brand, noindex). Contents: 6 classroom shelves (Start Here, Your voice, Your group, Arranging, Music library with voicing tags, Lives and replays; nothing deleted); weekly rhythm (Fri Denis sends 5 questions, Mon Deke answers 3 by voice memo, Wed 3 one-line replies, team runs welcome/regional/spotlight); load rules normal 15 min, road 1 answer 5 min, live week 70 min, holiday 0; 15-week calendar Dec 7 to Mar 15 from dekesharon.com /api/events (nothing listed until Jan 8; travel weeks Jan 4, 18, 25, Feb 8, 22, Mar 8; holidays Dec 21, 28); lives Tue Jan 12 hot seat, Feb 16 guest, Mar 16 hot seat, 2 PM ET; first questions Leila, Amy, Lisa (Dec 14), Tom (Dec 21). 5 Yes/Change items + "Copy my answers" (localStorage key tv-plan-ok-v1) for Deke to paste on WhatsApp. Classroom shelf list is from the about page and our notes; the live classroom was behind a login in both browsers, not checked. **LIVE for Deke (Denis chose dekesharon.com/r/):** https://dekesharon.com/r/total-vocal-plan-1207-a7e3.html (`public/r/total-vocal-plan-1207-a7e3.html`, commits af4c498, b909449 phone labels + "15 weeks", b20039f copy fallback; Railway deploys b8f8f291, e5b6b99c, 4cabe85e all SUCCESS). Tested signed out at 375 px Android UA: 6 tiles, 15 weeks, 5 items, labelled stacked rows, no sideways scroll; Copy falls back to execCommand + selectable box and reported "Copied". Artifact republished to the same version. **Next:** Denis sends Deke the link by WhatsApp; Deke pastes his answers back; on 5 yeses, Denis's first Friday questions go out Fri Dec 11 for Mon Dec 14.

## 2026-12-07: DEKE'S FEEDBACK ON THE LIVE PICKS, SMART CUTS v2 (in flight)

- **Deke (WhatsApp, Dec 6 9:34 PM):** clips start mid-verse and cut mid-word ("AI picked them"); wants the build-up to the audience cheering and the chorus of the song; never the out-of-tune bits; group names: he says he included them at some point; the strange sunset sound is the Zadar Sea Organ; under-18 is no worry; he "approved some".
- **Causes found:** v1 previews were a blind 12 s from 35% into each clip (`live-picks/build.py`). His approvals were NOT saved: `/api/content-review/<week>` only saves when every one of the 30 items has an answer (decisions null, submittedAt null on 2026-12-07).
- **v2 built in `media/engine/live-picks/v2/`:** `analyze.py` (all 50 clips done: 16 kHz wav, AudioSet AST per-second cheer/applause/singing/speech/sea-organ scores, 50 ms loudness), `listen.py` (Gemini whole-clip context: content, group name, songs; its timestamps drift, e.g. 225-305 s on a 195 s clip, so they are only used when inside the clip), `cut.py` (local candidates: build into each cheer, most-repeated section = chorus, loudest 30 s; snaps in/out to breath gaps; rides into cheers; Gemini judges each excerpt for clean start/end, tuning, chorus; renders 540p previews to v2/out). Local-only proof cuts: #12 klapa 245.9-288.5 (into applause), #34 beatbox 141.8-185.5 (into applause).
- GEMINI_API_KEY is free tier: 20 requests per model per day (3.1 Pro and 3.5 Flash used up 2026-12-07). Composio Gemini instant account cannot take audio. **Denis chose (menu): "Free local model on the GPU"**: Qwen2.5-Omni-7B thinker via `v2/judge_local.py`, must pass `judge_local.py calibrate` (original vs same excerpt made sour, 60 cents detuned copy mixed in; needs a gap of 2+ and a stable score) before judging. `cut.py` uses it by default (`LIVE_PICKS_JUDGE=gemini` switches back).
- **Denis chose (menu): "You listen, machine cuts".** `v2/pick_auto.py` (no AI judge): per clip the build into a cheer > chorus (most-repeated harmony) > loudest 30 s, `cut.plan` snaps to breaths, a wider second search on weak edges, edge proof in dB (gap < 4 dB = flagged on the page). 47 cuts (22 to 47 s), 15 end on the crowd cheering, 13 flagged edges, 3 clips with no singing (#14 waterfront, #31 dark nave, #37 improv circle). Results `v2/work/NN.auto.json`, previews `v2/out/`. Run with `DEKE_DBX_PORT=8797` (8791 was taken by another project's http.server).
- **Denis's listening page, private Artifact (republish here):** https://claude.ai/artifact/JuGEBgmRXsdssP7oTref6z (slug 90f76adc-6998-4946-97f0-d20c5a25bf4b, version 1796667086-51de). Built by `v2/make_page.py` + `v2/template.html` -> `v2/index.html`; files v/NN.mp4 <- out/NN.mp4, s/NN.jpg <- out/NN-sheet.jpg, published in 4 batches (196 MB). Group names where known (Singapore contest groups from banners, Octave Fusion, the Philippines group, klapa from Zadar, Micappella); #19 labelled the Zadar Sea Organ; under-18 flags dropped (Deke: no worry). Tick = "In tune, send to Deke"; Copy gives `In tune for Deke: n, n, ...`. PROOF: same files served locally: 50 cards, 47 videos, #12 plays (42.6 s), no sideways overflow at 1280 and 375 px, tick + count work. Not verified: playback inside claude.ai (the browser pane is not signed in there).
- **Next:** Denis pastes his "In tune for Deke" line -> post those cuts to a new dekesharon.com review page (explicit pick mode, needs every card named; ask Deke for the unnamed groups in the card notes) -> Denis sends Deke the link.
- **Local ear FAILED calibration (2026-12-07, twice):** Qwen2.5-Omni-7B (downloaded to the HF cache, ~22 GB; `accelerate` pip-installed) gave the original and the deliberately sour copy the same 8/10 and echoed the prompt's own words; with a neutral prompt it called the sour copy IN_TUNE and called BOTH the clean and the mid-word cut "CUT". Not usable as a judge; `cut.py` must not run with LIVE_PICKS_JUDGE=local. (GPU had 22.6 GB free after ComfyUI /free; memory was not the problem.) Back to Denis for the judge choice. Any judge (Gemini included) must pass `judge_local.calibrate`-style sour/clean and mid-word tests first.
- **DONE: review page saves every tap (Denis chose "Yes, save each tap").** Commit fabe1e5 on main, Railway deploy 83042722 SUCCESS. Taps autosave into `draftDecisions`/`draftNote`; only "Send my answers" writes decisions/submittedAt. Engine (`review.py` tick): at the deadline without Send, draft Skips hold posts back, draft Approves never post; a Skip/Hold tapped after Send still holds; newsletter never from a draft (weekly or stand-alone `newsletter.finalize`). Compare-and-swap saves + client seq, 409 for a tab opened before a re-post, re-post keeps draft taps only for unchanged items, force wipes all. Reopening restores taps except the newsletter. Three fresh validation reviews (5 + 4 + 3 findings, all fixed). PROOF: live API test on dry-2026-12-07 (8 of 8: partial tap saved as draft only, older save ignored, partial Send refused, full Send sets decisions, tap after Send leaves sent answer unchanged, stale tab 409, bad token 403, re-post without force 409) and browser at 375 px: tapped Skip, reloaded, Skip still pressed, "1 of 3 answered". Local deke folder fast-forwarded to fabe1e5 (its unrelated edits untouched). Note for Denis: his bcc'd copy shares Deke's link, so his taps there now save as drafts (they can only hold posts back, never post).


## 2026-12-06 (evening): NO DOUBLING UP + WHAT TRAVEL FOOTAGE IS LEFT

- **Denis watched all 4 Carnegie reels: "They're all fine."** Asked: make sure the new ones don't repeat what was posted, and is there more live travel content.
- **Repeat check** (all 167 distinct Deke posts in Postiz since Jul 26 + the bank): no new reel repeats a past post word for word. Closest: `carnegie-perform-perform-perform` (Wed Dec 9) makes the same point as the Nov 21 reel "The best rehearsal is a performance" (18 days apart, different hook; left as is). The real repeats were in the bank: 6 text posts said the same as the new reels and the planner could pick them (Facebook gets both lanes). Set to `held_repeat` with a heldNote: text-carnegie-four-words, text-business-half-your-time, text-snc-accessible-arrangements, text-snc-still-at-it-after-30-years, text-snc-five-things-they-get-right, text-a-theme-for-every-season. `trip-snc-connection-with-audience` notBefore 2027-01-04 (spaced from the Carnegie connection reels Dec 11 and 16). Backup `engine/bank.json.pre-dedupe-2026-12-06`.
- **Second kind of doubling found and fixed:** the weekly planner never looked at Postiz, so in weeks that already had a hand-planned reel (Dec 1, 3, 5 did) it put a second reel in the same Tue/Thu/Sat slot. `batch.plan` now skips any channel that already holds a Deke post that day, in Postiz or in a batch still awaiting Deke (`taken_slots()`); a failed Postiz read stops the plan. Simulated Dec 14 (no writes): only 2 text posts (Threads Mon 14, LinkedIn Wed 16), all reel slots skipped. Reel slots open again Thu Dec 31. MINE-PROMPT: text posts must not repeat or sum up the reels from the same video. Commit c65a30f, site redeploy 6ee74f78 SUCCESS.
- **Travel footage:** nothing new from Deke since Nov 24. `deke-media/incoming/totalvocal-skool` (137 videos, 108 GB, not indexed) is our own old copies, not new footage. Unused live singing (the engine only mines talking): Croatia CROappella IV Jul 24-27 (about 30 clips of 1 to 4 min, groups on stage, klapa 0015/0016 with Deke's explanation), China Pingtan Aug 29 (0050 to 0056 plus IMG_6832/6833/6834, 1 to 7 min), Straight No Chaser concert Nov 20 (7083, 7087 Christmas song, 7088), Singapore Jul 3-4 (one 41 min clip + 8 short), general Broll 15 short. Rights: SNC is a signed pro act (do not post their singing); festival groups need credit and an OK; check every frame for minors.
- **Pick page (Denis chose "Pick page first"), private Artifact, republish here:** https://claude.ai/artifact/2ZxAa4SkdJuVVoC7MB9kk5 . 50 unused performance clips (China 10, Croatia 31, Singapore 9; SNC and general Broll left out), each a 12 s preview from 35% in + 6-frame sheet, rated by Claude after looking at every sheet: 12 strong, 27 maybe, 11 skip. Strong: China hotel-lobby batik jam (#8-10, group name unknown), Pingtan finale with crowd (#6), the klapa (#12-13), beatbox battle and solo (#22-23), Singapore "The Vocals" contest groups The Close Calls, Under The Covers, SMU Voix, Earl The Band (#43, 44, 46, 47). Flags: teenage campers (Croatia workshops, church concert), #42 Singapore school assembly (hundreds of students), #37-39 repeat the Aug 13 improv-circle post, #5 Sia cover, Micappella is a pro group. Build: `media/engine/live-picks/build.py` (reads via dropbox_stream, skips built clips), `make_page.py` + `template.html` -> index.html; publish with files map v/NN.mp4, s/NN.jpg from out/. Page has tick boxes and "Copy my picks" -> Denis pastes "Live picks: ...". Nothing cut or scheduled. Next: Denis's picks -> "Live from the road" reels with group credit + a line in Deke's voice, needs_deke true (his OK on each group).
- **Denis: "for him to pick".** Deke's copy is on dekesharon.com (explicit pick mode, nothing posts from it): https://dekesharon.com/content-review/2026-12-06 (token in `media/engine/live-picks/deke-review.json`). 30 clips (site max 30): the 12 strong + 18 maybes in trip order; dropped near-repeats #3, 25, 26, 28, 29, 32, 33, 45, 48 and all skips. Previews/posters uploaded to Postiz media (`uploads.json`); built by `deke_page.py --post` (re-post keeps the token while unanswered). Notes to Deke flag possible under-18 singers, the unnamed batik group, the pop cover and Micappella. Tested signed out at 375 px (Android UA): 30 of 30 videos load (>11 s each). Read answers with `common.site_api("GET","/api/content-review?week=2026-12-06")`; follow-up `deke-live-picks-answer-1210` due 2026-12-10T15:00Z. Delivery (Denis chose, menu): Denis sends it to Deke himself by WhatsApp; draft given 2026-12-06. No engine email.

## 2026-12-06 (afternoon): DEKE'S DROPBOX FOOTAGE NOW COMES FIRST, 8 WAITING REELS SENT TO DEKE

- **Denis: "Why are we not using the content he put in the Dropbox?"** Findings: the Dropbox sync works (autopilot every 6 h, last "nothing new" 2026-12-06 13:23, newest clips Nov 25). Causes: (1) the queue was hand-filled to Dec 29 on Nov 16, so the 8 reels mined Nov 30 (4 Carnegie Hall, 4 Teaching 1700 kids) had no slot; (2) `weekly.pick_source` mined Deke's 8 newest YouTube uploads before any Dropbox clip; (3) 111 of 159 Dropbox clips have no speech (b-roll), so the engine never builds a post from them; (4) kids reels are needs_deke.
- **Dec 5 weekly run died:** the PC hard-rebooted (Kernel-Power 41, Event 6008) at about 12:10 PM while `transcribe.py` ran on y4hldFKu2UE after mining Zio3cjMo398 (+10 items). No week was planned and last-weekly.json still says Nov 28; the watchdog did not flag it (open: watchdog should notice a weekly run that started but never finished).
- **Denis chose "Fix all of it" (menu).** Commit 706a39c (pushed; site redeploy c26cdb05 SUCCESS):
  - `weekly.pick_source`: Dropbox clips first, newest modTime first, undated last; then YouTube newest 8; then back catalogue. Dropbox clips are already transcribed, so mining them needs no GPU.
  - `config.json` dropbox_exclude + `Carnegie Hall - 4 tips/DJI_..._0064_D.MP4` (false start of 0065). Backup `config.json.bak-20261206-dbx-first`.
  - `review.finalize`: needs_deke items post only on an explicit Approve; silence holds them (status back to rendered, week cleared, named in Denis's email as held_no_approve).
  - `review.send`: optional `deadline_override`, `intro`, `subject`, `button`, `silence_line` from batch.json; default wording unchanged (fresh validation agent confirmed byte-identical). Needs_deke cards get "ONLY POSTS IF YOU TAP APPROVE" in their source note.
  - New `engine/plan_extra.py <YYYY-MM-DD key> --deadline ... --item id=date ... [--send]`: plans rendered reels on chosen dates (YT 11:00, IG/FB 12:00, TikTok 16:00) and sends them to Deke's review page. Refuses a used key, duplicates, skool_only, notBefore/notAfter, past deadlines; send failure = send_failed (tick retries). Use a non-Monday key (weekly run plans Mondays only).
- **SENT to Deke (2026-12-06 15:45, bcc Denis):** batch `engine/batches/2026-12-09` (key 2026-12-09 because 3 bank items already use week 2026-12-07), page https://dekesharon.com/content-review/2026-12-09 (token in batch.json), deadline **Tue Dec 8 21:00 ET**; daily 9:00 review tick finalizes Wed morning. Carnegie: perform Wed Dec 9, connection Fri Dec 11, no-little-people Wed Dec 16, business Fri Dec 18 (silence = yes). Kids (Approve only): benji Mon Dec 14, movie-song Mon Dec 21, in-your-eyes Wed Dec 23, hi-hat Mon Dec 28. 32 posts, Postiz dry run ok. Checked in the browser: all 8 videos load (23 to 48 s), 4 kids cards carry the Approve-only note. Known: the page's general line still says "no answer, everything goes out" (site text, not changed); the site's "Stay Informed" popup also shows on the review page. Bank backup `engine/bank.json.pre-extra-2026-12-09`.
- **Follow-up queued:** `deke-extra-carnegie-1209-check` due 2026-12-09T15:30Z.
- **Refill rerun DONE (no week planned; the Dec 12 run plans Dec 14):** mined Straight No Chaser IMG_7089 (+2: `trip-a-theme-for-every-tour`, `text-a-theme-for-every-season`) and IMG_7085 (+7: reels `trip-snc-lean-into-comedy` p7, `trip-snc-connection-with-audience` p7, `trip-snc-classics-you-can-sing-along-with` p6 needs_deke, `trip-snc-do-it-all-just-right` p6 needs_deke; texts `text-snc-five-things-they-get-right`, `text-snc-accessible-arrangements`, `text-snc-still-at-it-after-30-years`). render_queue 11/11, 0 failed, QA problems [] on all; caption sheet for connection-with-audience looked at (reads clean). Nothing scheduled; the 2 non-needs_deke SNC reels are eligible for the Dec 14 weekly plan.
- **Unused Dropbox clips where Deke talks (after this run):** Straight No Chaser 7084, Teaching 1700 kids IMG_2164/2170/2173, Croatia IMG_3059/3060 and DJI 0001/0008/0013.

## 2026-12-06: REAL MO CLIPS FOR THE TUESDAY LIVE (approved, 24 posts scheduled)

- **Denis:** Mo's part of the Bill Biffle live was never used; pull clips to promote Tuesday. Chose (menu) "Also swap today's 11 AM": clips for Sun 11 AM (swap), Mon 11 AM (new), Tue 9 AM (swap).
- **Clips (bank items, batch mo-field-live-2026-12-08, source `media/bill-biffle/bill-biffle-full.mp4`, voice cleaned with clean_audio.py into `media/audio-clean/bill-biffle-full-clean.mp4`):** `short-mo-stop-taking-risks` 2567.55-2587.10 + 2588.95-2603.45 (37.7 s, -14.7 LUFS); `short-mo-tree-without-branches` 3387.90-3427.10 (42.7 s); `short-mo-dont-say-barbershop` 4211.70-4229.20 (21.3 s, caption fix "in in membership"). Framing stack: Mo tile on top, Deke below; 3-up grid tiles [494,145,460,258] Mo / [966,145,460,258] Deke, 4-up grid near the end Mo [966,145] / Deke [494,501]. Kicker "MO FIELD · LIVE TUESDAY/TODAY", end lines "LIVE WITH MO FIELD / TUESDAY (TODAY) · 2 PM EASTERN / TOTAL VOCAL". Bank backup `engine/bank.json.pre-mo-clips-2026-12-06`.
- **Files:** `total-vocal-skool/mo-field-live-2026-12-08/promo/mo-clip-{sunday,monday,today}.mp4/.jpg`; `build_clip_manifests.py` -> `publish-manifest-{sunday,monday,today}-clip.json` (6 channels each, video on all; Sunday/Tuesday copy unchanged from build_manifest.py, Monday copy new). NOTHING changed in Postiz yet.
- **Review page (same as the event):** https://claude.ai/artifact/JpayM5Jhvq2ozzT1zRT3TK, new top section "Real clips of Mo".
- **DONE (Denis: "approve the Mo clips", plus "double up ... two a day on rotation: Instagram, Facebook"):** the 12 card posts (Sun 16:00Z + Tue 14:00Z) deleted and checked gone, the other 40 queue posts untouched; old manifests marked `deleted-replaced-by-clip`. Scheduled and read back (24 of 24, QUEUE, times match): Sun 16:00Z risks (6 ch), Sun 23:00Z songwriters (IG+FB), Mon 16:00Z tree (6 ch), Mon 23:00Z Stockholm (IG+FB), Tue 14:00Z don't-say-barbershop (6 ch), Tue 17:00Z risks again "in two hours" (IG+FB). Manifests `publish-manifest-{sunday,monday,today}-clip.json` + `{sunday-pm,monday-pm,tuesday-noon}.json` (`build_double_manifests.py`). Instagram items carry coverPath.
- **Two more clips (bank):** `short-mo-songwriters` 3530.66-3569.75 (42.8 s; fixes "At barbershop" -> "Barbershop", "boring" -> "borrowing"; do NOT add a "That barbershop" fix, it also hits "cover that barbershop song"); `short-mo-stockholm-choirs` 3350.15-3369.00 + 3371.05-3382.50 (34.4 s, drops "Crazy. Of which"). clean_audio.py rebuilds `media/audio-clean/bill-biffle-full-clean.mp4` from the original with ONLY the ids passed, so always pass all five short-mo-* ids together (last run did).
- **Follow-ups (tools/followups/queue.json):** deke-mo-promo-sunday-check (due Dec 6 23:45Z), -monday-check (Dec 7 23:45Z), -today-check (Dec 8 17:45Z), 8 posts each.
- **2026-12-07 sunday-check: 8 of 8 PUBLISHED** (common.deke_posts). 16:00Z: IG https://www.instagram.com/reel/DgnPaqFvyFT/, FB https://www.facebook.com/reel/1223033393719073, LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7535373955121971200, Threads https://www.threads.com/@dekesharon/post/DgnPUhXiS8U, YouTube https://www.youtube.com/watch?v=7UMYqKoLMr4, TikTok PUBLISHED (Postiz gives only the profile URL https://www.tiktok.com/@dekesharon). 23:00Z: IG https://www.instagram.com/reel/Dgn_JQDhcU_/, FB https://www.facebook.com/reel/1179209174518610. Nothing for Denis.
- (Old instructions, done:) delete the 6 Sunday post ids in `publish-manifest-sunday.json` and the 6 Tuesday ids in `publish-manifest-today.json`, check they are gone and nothing else moved, then publish the three -clip manifests with `scripts/postiz-publish.mjs`, read back with `common.deke_posts`. Sunday must be done before 16:00Z Dec 6; if no OK by then, Sunday keeps its card post and only Monday + Tuesday change.

## 2026-12-03: WATCHDOG RED EXPLAINED AND FIXED (nothing for Denis)
- The 8:30 AM RED email had two causes, neither a broken engine. (1) "Weekly run failed: no detail": the 28 Nov run planned and sent the week (12 of 14 reels rendered); 2 reels were refused by the cut check because the segment end lands mid-word (`deke-story-beats-perfect-online` at 3165.52 s, `bill-chat-sing-a-happy-song` at 1150.69 s). (2) "Cannot read the footage autopilot log": the internet was down at 7:26 PM on 2 Dec, the autopilot wrote a multi-line error, and the watchdog read the last line as a date.
- Fix (`engine/watchdog.py`, commit 8f922fb, pushed; site redeploy 24865dc5 SUCCESS): a weekly run that planned the week but had reels refused is an amber note naming each reel and its reason; the autopilot check reads the last dated entry and says so when a run failed because the internet was unreachable. Autopilot run by hand at 9:39 AM: "nothing new". Watchdog now: 0 red, 1 amber (the 2 reels).
- Still open: move the two segment ends to a silence and re-render (GPU, laptop, night queue). Queue runway is 26 days, so no rush.
- Found: `DekeDropboxAutopilot` will not start on battery (task setting), which is why the 8:34 AM start today reported 0x800710E0. It moves to the workhorse in ops-brain phase 1 (`ops-brain/PLAN.md`).

## 2026-12-02: SKOOL EVENT POSTED, DEKE INTERVIEWS MO FIELD (Tue Dec 8, 2 PM ET)

- **Posted (Denis: "approved, post the Mo event"):** event "Live with Deke: Mo Field" on the Skool calendar, Dec 8 2pm America/Toronto, 1 hour, Skool call, all members, email reminder 1 day before, cover uploaded. Skool caps event descriptions at 300 chars (titles at 30), so the event carries a 296-char version (on the review page). Community post "Tuesday: Deke interviews Mo Field, live" (General discussion, no email blast) is pinned: https://www.skool.com/deke/tuesday-deke-interviews-mo-field-live. Both checked on the feed.
- **Chrome trap:** clicking into Skool's Add event text fields let another extension take over the tab ("Cannot access a chrome-extension:// URL of different extension"). Fill with form_input refs and the TipTap editor (`.tiptap.ProseMirror` element `.editor.commands.setContent`) instead of clicking into fields.
- **Sunday post SCHEDULED (Denis Dec 2: "add one for the Sunday", then "Schedule it"):** 6 posts accepted at 2026-12-06T16:00Z (11 AM ET), read back: facebook, instagram-standalone, linkedin, threads, tiktok, youtube all QUEUE, no other posts that day. Angle: Mo's Oct 30 point (groups stop taking risks right before they win), badge "THIS TUESDAY", headline "WHY WINNING GROUPS / STOP TAKING RISKS". Files: promo/sunday-4x5.jpg, sunday-9x16.jpg, deke-mo-sunday.mp4 (10 s, -20.8 LUFS), publish-manifest-sunday.json (ids written back). 18 Mo posts in Deke's queue now (Fri, Sun, Tue). make_promo.py and build_manifest.py take keys as args; build_manifest never overwrites a manifest that holds postizPostId. Followup deke-mo-promo-sunday-check due 2026-12-06T17:00Z.
- **Social promo SCHEDULED (Denis: "schedule the Mo promo", Dec 2):** dry runs clean, then 12 posts accepted by Postiz; ids written back into both manifests. Read-back via `common.deke_posts`: 6 at 2026-12-04T16:00Z and 6 at 2026-12-08T14:00Z (facebook, instagram-standalone, linkedin, threads, tiktok, youtube), all state QUEUE, no slot clash. The public list endpoint returns no media for any post (old ones too) and there is no single-post GET, so media is not visible in the read-back; the publisher throws before send on a failed upload, so "scheduled" means media was attached. To pull a piece: delete its post by `postizPostId` from the manifest.
- **Built earlier (Denis chose "Announce + day-of"):** `total-vocal-skool/mo-field-live-2026-12-08/promo/` (make_promo.py cards 4x5 + 9x16, two 10 s shorts at -20.8 LUFS with the Maliboom bed, build_manifest.py -> publish-manifest-announce.json Fri Dec 4 16:00Z and publish-manifest-today.json Tue Dec 8 14:00Z; Instagram, Facebook, LinkedIn, Threads, YouTube Short, TikTok; X left out like Rasmus). Shown in the review page's promo section. Postiz check Dec 2: no Mo posts existed. Waiting on Denis's OK, then publish both manifests with `scripts/postiz-publish.mjs` and read back.
- **Cover swapped (Dec 2):** Denis supplied Mo's headshot, saved as `mo-headshot.jpg` (crop focus y 0.12 so her hair isn't clipped); covers rebuilt and the Skool event re-saved with the new cover ("Event updated", checked in the event card). Nothing open on this event.

### Draft notes (same day)

- **Denis:** create a Skool event, Dec 8, 2 PM Eastern, Deke interviews Mo Field; prepare it for review.
- **Review page (republish here):** https://claude.ai/artifact/JpayM5Jhvq2ozzT1zRT3TK (source `total-vocal-skool/mo-field-live-2026-12-08/REVIEW.html`, publish with `files` map for `cover-1460x752.jpg`).
- **Draft:** title "Live with Deke: Mo Field", 60 min, Skool built-in live, description, pinned community post, cover 1460x752 + 1920x1080 (`make_cover.py`, Rasmus layout plus the date).
- **Who Mo is (sources):** she joined the Oct 30 Bill Biffle live from the chat (segment 38:42 to 72:55, left out of the YouTube edit); Toronto, "I coach for a living", "when I was directing Stockholm City Voices for years" (her words, transcript `media/bill-biffle/labeled.json`); judged SING! Toronto beside Deke (cashboxcanada.ca); Rhythm of the Rockies (Calgary) post on her return to Canada from Sweden. Nothing in Gmail or Calendar.
- **Open:** Mo's photo is her Oct 30 webcam frame (soft); a headshot saved as `mo-headshot.jpg` in the folder replaces it on the next `python make_cover.py`. Stockholm line not confirmed by Mo. Denis to approve, then the event is entered in Skool (Chrome) and the post pinned.

## 2026-11-30 (later): NEW FOOTAGE MINED (Carnegie Hall tips + Teaching 1700 kids), 11 items in the bank

- **Denis: "mine the new Deke footage".** Mined by hand with MINE-PROMPT.md rules; files `engine/state/mined-dbx_Carnegie_Hall_4_tips_DJI_20261125071803_0065_D.json` and `mined-dbx_Teaching_1700_kids_DJI_20261027223921_0063_D.json`; `add_items.py` passed both first time. Bank backup `engine/bank.json.pre-mine-carnegie-kids-2026-11-30`. Nothing rendered, scheduled or posted.
- **Carnegie Hall (DJI_0065, Nov 25 selfie backstage, Deke alone, blur43, needs_deke false):** reels `carnegie-perform-perform-perform` (p8, 27.7 s), `carnegie-connection-not-perfection` (p8, 24.6 s, editNote: ear check a possible restart at 1:29), `carnegie-business-business-business` (p6, 35.7 s), `carnegie-connect-no-little-people` (p7, 34.1 s); text `text-carnegie-four-words` (p7), `text-business-half-your-time` (p5). The Taylor Swift / awards show story (3:37 to 4:13) left out: details unverified. DJI_0064 = false start of the same take, not used.
- **Teaching 1700 kids (DJI_0063, 44:43 school assembly, wide stage shot, blur169):** reels `kids-benji-is-based-on-me` (p9, 18.5 s), `kids-movie-song-filmed-for-a-week` (p8, 35.2 s, Sing-Off 17 cameras vs one movie camera, Barden Bellas finale filmed for a week), `kids-in-your-eyes-vocal-percussion` (p8, 27.5 s), `kids-hi-hat-breathe-in-on-the-teeth` (p6, 43.9 s); text `text-how-movie-singers-learn-their-parts` (p6). **All needs_deke true:** hundreds of students' faces are on camera and audible, so each needs Deke's OK plus the school's consent, or a tight crop on Deke only. Captions are re-transcribed at render with a whisperPrompt and captionFixes (Barden Bellas, Sing-Off, a cappella, In Your Eyes).
- **Kids reels cropped (Denis chose "Crop tight on Deke", 2026-11-30):** all 4 now `framing: region` x 750, y 400, w 427, h 240 (1920x1080 units): Deke from the thighs up, frame ends just above the front-row heads. Checked a frame every 2 s through every segment (74 frames): no student in frame, only a few distant dark balcony figures, not identifiable. `render.py` region now crops at the source's own resolution (sharp on 4K, same geometry for the 17 older region reels). Test render `kids-benji-is-based-on-me` OK: 22.7 s, -15.5 LUFS, QA clean, captions correct ("a cappella"). Students are still heard, so the 4 stay `needs_deke` (Deke approves on his review page). Bank backup `engine/bank.json.pre-kids-crop-2026-11-30`. Consent blocker closed by the crop.
- **Shareable clips page (Denis: "an HTML sheet I could look at and share with Deke"), live 2026-11-30:** https://dekesharon.com/r/deke-new-clips-1130-r8vq.html (`public/r/`, noindex, unlisted name; deke navy/gold light). All 8 reels rendered QA clean (LUFS -14.3 to -16.0); 540p 8-bit copies + posters on Postiz media (`media/engine/review-2026-11-30-new/public-urls.json`, rebuild with `build.py` there, it re-uploads only changed renders). Tested signed out in a fresh phone-size Chrome: page 200, all 16 media files 200, all 8 videos play. Captions checked: no stumble in "connection", "Barden Bellas, Pitch Perfect" correct. This is a look-and-share page only; approval still goes through Deke's weekly review page.

## 2026-11-30: AUTOPILOT "3 FAILED" EVERY RUN + TWO MORNING RUN FAILURES (fixed in code, nothing for Denis)

- **"3 new clips indexed, 3 failed" on every run since Nov 29:** the Vocestra Show Player (`vocestra/show-rig/player/server.py`, fixed `PORT = 8765`, running since Nov 29 1:35 PM) took port 8765, which was also `dropbox_stream.py`'s default. `_up()` saw any 200 on the port and trusted it, so every clip read went to the show player and came back 404. Clips stuck: `Carnegie Hall - 4 tips/` DJI 0064 + 0065 (new, Nov 25) and `Teaching 1700 kids/` DJI 0063 (15.35 GB). Dropbox itself was fine (temporary links OK).
- **Fix (`engine/dropbox_stream.py`):** default port now **8791** (`DEKE_DBX_PORT` still overrides; the Vocestra player keeps 8765 for the Dec 13 show, untouched). `_up()` now checks the body is `dropbox_stream ok` and stops with "port taken by another app" instead of trusting a stranger.
- **01:27 and 07:27 runs failed with WinError 10061 (connection refused to api.dropboxapi.com):** no proxy set; both runs fired 4 min late = PC waking from sleep before the network was back. `_api()` now waits 20 / 60 / 120 s and retries on a network error, then fails loudly.
- **The 08:30 watchdog red (exit 2) was the 07:27 failure.** Should clear on the next good run.
- **Verified 2026-11-30 ~2:15 PM:** a manual indexer run on the new port indexed all 3 with 0 errors: Carnegie Hall 0065 (4:33, "Hi folks, I'm backstage at Carnegie Hall, my 10th performance here"), 0064 (39 s), Teaching 1700 kids 0063 (44:43, a four-part harmony lesson). Ready to mine.
- **Follow-up check 2026-12-01 (read only):** autopilot fix holds. 4 runs since 2026-11-30T19:00Z, 4 "nothing new", 0 ERROR, 0 "failed", 0 "retrying in" lines (00:23Z on time; 07:50Z, 13:58Z and 22:17Z ran late after sleep, all clean). DekeDropboxAutopilot last run 12/01 17:16 local, result 0. Watchdog still RED (last run 12/01 08:58, result 2) but no longer for the autopilot: (1) "Could not read Postiz: WinError 10013" at the 08:58 wake-up run, (2) the Nov 28 weekly run ended ok=False because 2 of 14 renders failed (`deke-story-beats-perfect-online`, `bill-chat-sing-a-happy-song`). Alert emailed to Denis.

## 2026-11-23: WATCHDOG RED "AUTOPILOT 475 HOURS" (root cause found, Dropbox fix waiting on Denis)

- **Cause 1:** the Nov 5 Claude reinstall (`claude-reinstall/reinstall.ps1`) paused all Claude-path tasks and never restored three of them: `DekeDropboxAutopilot`, `Deke Channel Pulse Scrape`, `Deke Skool Pulse (daily)`. The Paused Jobs page (https://claude.ai/artifact/7cj1hczZiaGrxcjYZX3UfL) has no choices recorded. Denis asked to fix the alert, so `DekeDropboxAutopilot` was re-enabled 2026-11-23; the two pulse tasks stay off (not part of this alert; Channel Pulse costs about $0.35/day on Apify).
- **Cause 2 (the real blocker):** the first run failed: `rclone lsjson dropbox:TotalVocal Skool` gives "directory not found". Deke's shared folder is no longer added to Denis's Dropbox (laflamme.denis@gmail.com, 9.25 GiB total, 11 MiB used); adding it back gives `insufficient_quota`. The folder holds about 90 GB (126 clips indexed Nov 3). No local fix exists: needs more Dropbox space or a different way to read the folder.
- **Watchdog fixed (`engine/watchdog.py`):** it read the retired `D:/deke-media/autopilot-log.txt` (so "Is the D: drive plugged in?" was wrong); now reads `engine/state/dropbox/autopilot-log.txt`. A failed autopilot run is now red (was shown as amber "activity"). The bank note no longer claims it refills while `live=false`.
- **Denis: no paid Dropbox just to reach Deke's files.** Fixed in code instead: `engine/dropbox_stream.py` now reads the folder by its namespace id (shared_folder_id 14616661107, header `Dropbox-API-Path-Root`), which works while it is NOT in Denis's Dropbox and uses no space. Lists with `files/list_folder` (881 files, 218 GB, 156 videos; 30 new clips since Nov 3, e.g. Singapore Broll, Teaching 1700 kids) and reads through `files/get_temporary_link` behind the same local proxy on 127.0.0.1:8765, so `served()`/`url()`/`list_remote()` callers (indexer, render.py, dbx_frame.py) are unchanged. Tested: ffprobe of a 15.4 GB clip 4.4 s, 4 s cut from its middle 6 s. Login = rclone's existing `dropbox:` token, read at run time, never printed. `dropbox-autopilot.mjs` lists with `dropbox_stream.py lsjson` instead of `rclone lsjson`.
- **Traps found:** `sharing/get_shared_link_file` cannot seek (end of a 15 GB file timed out at 120 s), so do not use the shared link for reads. ffmpeg 7 "soft-seeks" by draining the whole response on a keep-alive connection, so the proxy sends `Connection: close` on every file reply.
- **Engine went live 2026-11-23 (Denis: "Go live now"):** `engine/config.json` `live: true`. No stale batches (Nov 2 vetoed, Nov 9 superseded). Next weekly run Sat Nov 28 07:00 mines up to 2 videos and sends the next week to Deke for review. The same commit carries the YouTube 12:00 to 09:00 slot change already in the working tree since Nov 20 (backup `config.json.bak-20261120-yt0900`).
- **Week of Nov 30 contact sheet (private Artifact, republish here):** https://claude.ai/artifact/ARZYvjPCFKkQuPQKbYFJpe (source `engine/batches/2026-11-30-deke-plan/CONTACT-SHEET.html`, built with `engine/build_contact_sheet.py --week`). Reels: Tue Dec 1 smile, Thu Dec 3 Rasmus Sweden sings, Sat Dec 5 just people, all `needs_deke`, all on Deke's review page. Deke's answers as of Nov 23 09:40: none (`decisions: null`). Nudge drafted for Denis to send by WhatsApp. Calendar check Fri Nov 27 09:00.
- **"Just people" (Sat Dec 5) middle was mumbled (Denis):** voice isolation garbled "compelling" in "That's the most compelling thing of all" (source 630.4 s; isolated heard "iconic", camera heard it cleanly). New `audioBlend.ranges` in render.py ([[src_start, src_end, clean]], 0.3 s fade inside each edge); this reel = clean 0.6 with [[629.45, 632.9, 0.25]]. A full camera-heavy range up to the cut failed the cut-in-silence check (room tail), hence the fade back to 0.6 before 633.3. 0.10 was also tried: no clearer, more boom, so 0.25 kept. QA passed (32.1 s, -15.1 LUFS). Swapped in Postiz with `replace_posts.py 2026-11-30 trip-a-cappella-is-just-people --apply` (12 posts confirmed). Deke's page card updated, same token (`media/engine/review-2026-11-15/update_just_people_2026-11-23.py`, preview https://uploads.postiz.com/kviRk4i5BX.mp4; old C8SMkld9Jc). Contact sheet republished. Bank backup `engine/bank.json.pre-justpeople-mumble-2026-11-23`.
- **Second pass (Denis: "you removed the audio processing", "if you feel SHY is cut off"):** "shy" is drawn out and rings to ~634.0 s; the cut at 633.30 chopped it (the isolated voice had hidden this since Nov 16). Segment 2 end 633.31 -> 634.30 (cut snaps to 634.38; "then" still out). Override narrowed to the one word: ranges [[629.95, 631.1, 0.25]], 60% blend everywhere else. Whisper on the render: "shy" 1.00 (was 0.22), "compelling" clear. 33.2 s, -15.1 LUFS, QA clean. Postiz swapped again (12 confirmed), Deke's page card updated (preview https://uploads.postiz.com/fYiuIL7727.mp4), contact sheet republished. Lesson: after any blend change, recheck every cut by ear-level data on the CAMERA audio, not the blend.
- **Deke (Nov 23, WhatsApp): "These look great", but wants Rasmus's music or Swedish choral music under `short-rasmus-sweden-sings` (Thu Dec 3) instead of his own House Jacks "Maliboom" bed.** Rasmus sings in Ringmasters. Four Ringmasters tracks of traditional Swedish songs (public-domain melodies; the recording and arrangement still need Rasmus's OK) were rendered under the reel at matched loudness (all -15.1 +/-0.1 LUFS), for private previews only. Listen page: https://claude.ai/artifact/Ur96n3hjanHAMf3dFQnwzQ (my pick: Glans över sjö och strand, an Advent song). Preview beds are in `my-video/public/music/preview/` and props in `media/engine/work/sweden-preview-*.props.json`. **DONE (Denis chose Glans and "Skip permission", so Rasmus was not asked):** bed `my-video/public/music/ringmasters-glans-over-sjo-och-strand.mp3`, bank `polish.music` with musicUnder 0.0698 and musicSwell 0.3 (+2.9 dB to match Maliboom), plus a `musicNote`. Backup `engine/bank.json.pre-sweden-bed-2026-11-23`. Re-render 37.85 s, -14.9 LUFS, QA clean. `replace_posts.py` rebuilt the 4 Thu Dec 3 posts in the same slots, and all 12 are confirmed. Deke's page (same link, built by `update_sweden_bed_2026-11-23.py` on top of the just-people state) plays https://uploads.postiz.com/ix519jcqEZ.mp4. Contact sheet v4 republished. Risk accepted: a possible Content ID claim on the YouTube Short. **Denis confirmed by ear 2026-11-23.**
- **Still paused from the reinstall (not decided):** `Deke Channel Pulse Scrape`, `Deke Skool Pulse (daily)`.

## 2026-11-16 (evening): DEKE'S SECOND ROUND OF NOTES (audio middle ground, Golden bed, order, TMN camp)

- **Deke (WhatsApp 11/16 11:47-11:55):** (1) an audio option between the garbled (isolated) and the "super boom echo" (raw camera) audio; (2) rain short: EXIT singing Golden under his voice instead of the Maliboom theme; (3) post the coaching reel where he is off screen LAST (the top card on his page = `trip-harmony-at-the-holidays`); (4) next batch: a Too Many Notes episode he shot at camp three years ago, cut the Camp A Cappella intro, single locked-off front camera is fine.
- **Review page for Denis (private Artifact, republish here):** https://claude.ai/artifact/Ehvv7aJZfjgZfFVreaULwo (source `media/engine/review-2026-11-16-notes/`, published from a scratchpad copy because Artifact files must sit under the working dir or scratchpad).
- **(1) Audio options built, nothing applied:** same 42 s of `trip-you-can-hear-a-smile`; camera audio (EQ: HP 100, -6 dB at 220, -2 at 500, +3 at 3.2k, light gate) mixed with the cached isolated window (`media/engine/clean-windows/`, no new ElevenLabs spend). GCC-PHAT shows camera and isolated tracks aligned to 0 ms in 3 of 4 windows (envelope methods showed a fake 15-26 ms from reverb smear). Voice-over-room spread (p90-p15, 20 ms frames): camera 11.6 dB, EQ only 13.1, 60% clean 16.5, 75% clean 21.0 (suggested start), 85% clean 25.5, isolated 36.7. Work files in `%TEMP%/blend`. **To apply:** render.py needs an `audioBlend` option (EQ chain + weight) for the 7 Croatia reels, then re-render + `replace_posts.py` per week.
- **(1) DONE (Denis: "60% is acceptable, above that the words garble"):** new `audioBlend: {clean: 0.6}` in render.py (camera audio with BLEND_EQ, loudness-matched, mixed 40/60 with the cached isolated window; captions from the original audio; commit c63c1b1). All 7 Croatia coaching reels re-rendered (QA clean, -14.8 to -15.4 LUFS; smile voice-over-room 11.4 -> 15.0 dB), old renders in `media/engine/before-blend/`, bank backup `engine/bank.json.pre-audio-blend-2026-11-16`. `replace_posts.py` for weeks 11-30, 12-07, 12-14, 12-21: all weeks confirmed; read-back 82 live, 0 missing, 0 duplicate slots.
- **Denis's video page (works):** https://dekesharon.com/r/deke-notes-1116-k7q2.html (`public/r/`, noindex). The audio clips first failed everywhere because they were 10-bit H.264 (High 10) cut from DJI footage; re-encoded `-pix_fmt yuv420p`. Always check pix_fmt before handing over video.
- **Deke's review page updated (same link/token):** `media/engine/review-2026-11-15/update_after_notes2.py --apply` (rebuilds the page from the stored copy, since GET returns only answers). 7 coaching reels with the blend + rain with Golden, 8-bit previews, holidays card moved after the other coaching reels, intro line added. Posted body saved in `site-review-after-2026-11-16-evening.json`. Deke still has not pressed Approve.
- **(2) DONE, rescheduled:** `my-video/public/music/exit-golden-0057.m4a` = camera audio of DJI_0057 1:28 to 2:30 (EXIT sings Golden in the rain; Whisper hears "gonna be golden" at 1:42 and 1:51). Item `polish` = config reel_polish with music swapped, under 0.14 (about 15 dB below voice), swell 0.5. Re-render OK 37.7 s / -14.4 LUFS, voice sections identical in level, closing card -27 -> -18 LUFS. `replace_posts.py 2026-12-14 china-rain-show-must-go-on --apply`: 4 posts swapped, week 12 posts confirmed. Bank backup `engine/bank.json.pre-golden-bed-2026-11-16`.
- **(3) Checked, waiting on Denis's order call:** raw frames of DJI_0009 at 22:22-23:28: Deke is outside the camera's view for most of the holidays cut (arm only), so no reframe helps; autopilot (same session) has him half in at the edge. New `engine/move_items.py DATE=item ... [--apply]` reorders scheduled items across weeks (permutation only, deletes + checks + rebuilds + publishes like replace_posts). Dry-run of the proposed order passes. Proposed: Dec 1 smile, 5 just-people, 10 kindergartners, 15 ABBA, 17 quieter, 22 autopilot, 24 holidays (last, Christmas Eve), 26 Bill harmony-vs-rhythm, 29 Rasmus blow-to-throat.
- **(4) Blocked on footage:** the raw camp TMN files are not in the shared Dropbox (`TotalVocal Skool`: China, Croatia, Singapore, card68 masters, arrangements, Sing-Off beds, deke-media), Denis's Drive, Gmail, or local disks. His Sept 9 email confirms unreleased TMN footage "from three years ago". The 5 YouTube TMN 2025 episodes are already edited (angle cuts, on-screen text), so not what he means.
- **Caught:** two processes sharing `dropbox_stream` port 8765 kill each other's reads (the first to finish stops rclone). Use `DEKE_DBX_PORT=8766` for side work while a render runs.
- **(3) DONE (Denis chose "End on Dec 24"):** `move_items.py ... --apply` moved 9 items across weeks 11-30 to 12-28 (36 posts deleted and rebuilt; backups `manifest.pre-reorder-2026-11-16.json` per week, `engine/bank.json.pre-reorder-2026-11-16`). Read-back: Dec 1 smile, 3 Rasmus Sweden, 5 just-people, 8 Bill Oktoberfest, 10 kindergartners, 12 Rasmus off paper, 15 ABBA, 17 quieter, 19 rain (Golden), 22 autopilot, 24 holidays, 26 Bill harmony-vs-rhythm, 29 Rasmus blow-to-throat; 82 upcoming, 0 missing, 0 duplicate slots. Ear check on ABBA "seeing the smiles" and quieter "grabbing the intensity" now due before Dec 14.
- **Artifact video lesson:** Denis got no playback from relative `v/*.mp4`, from uploads.postiz.com URLs, or from base64 data URIs. Working: page declares `capabilities: {assets: {}}`, clips + posters uploaded with Artifact `asset: true`, `src` = returned `/_blob/<id>` (ids in `review-2026-11-16-notes/artifact-blobs.json`). The 540p copies are also on Postiz media (`public-urls.json`) for the dekesharon.com review page.
- **Blockers (Denis):** get the camp Too Many Notes footage from Deke into the shared Dropbox (straight-ahead camera is enough). Deke's dekesharon.com review page is NOT updated yet with the Golden rain short (one refresh after the audio + order calls).

## 2026-11-16: DEKE'S NOTES ON THE REVIEW PACK, 9 PIECES RE-CUT AND RE-SCHEDULED

- **Deke (WhatsApp 11/16):** (1) the first videos (Croatia coaching) sounded garbled and slurred, "like I'm drunk... is this AI imitating my voice?" though he likes the content; (2) rain short: show them performing in the pouring rain, too much pre-rain footage, anti-climactic; (3) Zadar reel: put up the CROappella logo / mention the festival and Croatia at the end ("Coachella" in his message = dictation of CROappella). Denis: the interviews are all great.
- **Cause of (1):** ElevenLabs isolation on far-mic room audio rebuilt his voice with artifacts (Whisper already misheard it). Close-mic interview Shorts keep their cleaning. **Rule: never isolate far-mic / roomy trip footage; use the camera audio.**
- **Fixed:** 7 coaching reels `audioClean: false` (original camera audio, untouched, `audioNote` on each). Rain short: new `picture` list (old one in `picture_before_2026_11_16`): opens on DJI_0059 torrential rain on stage (file is upside down, new `rotate180` picture option), GOLDEN still lands on "Golden", rain sheet on "the rain started", EXIT under umbrellas on "the show kept going", ends on the 0058 poncho smile; pre-rain picture 25 s -> 10.6 s. Zadar: new `imageCard` (Remotion `ImageCard`, render.py prop) shows the official CROappella IV poster (croappella.com/Logo4.svg, "with special guest Deke Sharon", "Zadar, Croatia", July dates cropped off; `my-video/public/brand/croappella-iv.png`) from "It's just stunning" to the closing card; caption, title and TikTok copy now name CROappella IV, Zadar, Croatia (old copy in `copy_before_2026_11_16`).
- **Render notes:** smile end 981.30 is the valley between "joy." and "And Ian" (no gap); room tail trips `loud_at`, so new item key `loudEndOK` (hand-checked ends, 80 ms fade). ABBA captionFix keeps "like Dancing Queen. What, a song about". Zadar's first try died on `mkl_malloc` (transient memory), retry OK. All 9 QA clean, LUFS -14.4 to -16.1. Commit 3f01b06.
- **Postiz:** new `engine/replace_posts.py <monday> <ids> --apply` (deletes the item's posts, checks the rest of the week is untouched, rebuilds rows from the bank in the same slots, `plan_week.publish`). All 36 posts swapped in weeks 11-23 to 12-28; read-back 82 upcoming, no duplicate slots, last Tue Dec 29. Manifest rows carry `replacedFrom`.
- **Deke's review page updated, same link** (dekesharon.com/content-review/2026-11-15, token in `media/engine/review-2026-11-15/deke-review.json`): 9 cards titled "Updated: ...", one "what changed" line on each, intro line added. Script `media/engine/review-2026-11-15/update_after_notes.py`; stored review before the change in `site-review-before-2026-11-16.json`. Deke has still not pressed Approve (decisions null).
- **For Denis's ear (low stakes):** "just people" captions now hear "most important thing" (earlier pass "most compelling"); "smile" hears "the more hearty". Bank backup before these edits: `engine/bank.json.pre-deke-feedback-2026-11-16`.
- **Next up:** Denis sends Deke the reply; Deke approves on the page.

## 2026-11-16: MULTILINGUAL TEST, FOUR-TIPS REEL IN FRENCH AND GERMAN (nothing sent to Deke)

- **Why:** AltaCross (Maxime Aiguier) pitched Deke voice-kept dubbing into Japanese, German, Korean; Deke replied "I think we have this ability built in already - Denis?" (Gmail thread 1a1e509fb86ee60e, unanswered).
- **Decided (Denis menu):** sample = `wa-four-tips-full` reel; voice only, no lip-sync.
- **Built:** `engine/dub_sample.py <item> <langs>`: base audio only goes to Fal `fal-ai/elevenlabs/dubbing` (clones Deke's voice from the clip, $0.60/min), dub laid back on the caption-free base, Whisper captions in the language, optional `<dubs>/<id>-<lang>.fixes.json` caption corrections, DekeShort render with new `joinWord` prop (REJOIGNEZ / MACH MIT BEI). Reuses a paid dub if the raw file + `.request` exist. bank.json untouched.
- **Output:** `media/engine/dubs/wa-four-tips-full-{fr,de}.mp4` (107.7 s, -14.9 / -14.6 LUFS, QA clean, caption sheets checked). Fal requests FR 01a1e50e-ac15-7e72-ab72-bf3941460425, DE 01a1e51b-29a4-75a3-8679-28ed9c08c3ab. Spend about $2.16. Dub took 21 s per language.
- **Review page (private Artifact, republish here):** https://claude.ai/artifact/DRXH883Cup4T7vt2UjwXxo (source `media/engine/dubs/review/index.html`, previews in `review/v/`).
- **Findings:** French good (vous throughout; literal "fusion" for blend; "pull people early, after rehearsal" mistranslated). German mixes ihr / Sie / du and uses "Blendprobleme", "Noten klopfen": not publishable as is. For real publishing: own the translation (Claude + a cappella glossary + one form of address, native skim), then his cloned voice reads it. Lip-sync on Fal: sync lipsync-2 $3/min, pro $5/min.
- **Caught:** render.caption_sheet temp tiles (`work/cap_NNN.jpg`) collide with a concurrent render; dub_sample.py now uses a private folder. The engine's own render.py still shares the name.
- **Next up (Denis):** watch the page; decide whether to send it to Deke (artifact video does not play for others: use the dekesharon.com content-review page) and how to answer the AltaCross thread.

## 2026-11-15 (night): ALL 15 REVIEW PIECES SCHEDULED, QUEUE RUNS TO DEC 29

- **Denis's call:** schedule the whole 2026-11-15 review pack as if Deke approved everything, locked cadence (3 reels a week Tue/Thu/Sat, text in the empty Wed Nov 25 slot). Deke has NOT clicked Approve yet; his review page (dekesharon.com/content-review/2026-11-15, explicit mode) still says nothing posts without Approve.
- **Scheduled with `plan_week.py plan` + `publish` for Mondays 2026-11-23, 11-30, 12-07, 12-14, 12-21, 12-28:** 62 posts, every week confirmed in Postiz; read-back = 82 upcoming posts, no duplicate slots, last Tue Dec 29 19:00 UTC. Manifests in `engine/batches/<monday>-deke-plan/`.
- **Order:** Wed Nov 25 text four-ways-to-match; Thu Nov 26 klapa; Sat 28 Bill sing-out recruit; Tue Dec 1 harmony-at-the-holidays (Christmas album); Thu 3 Rasmus Sweden sings; Sat 5 hear a smile; Tue 8 Bill Oktoberfest; Thu 10 just people; Sat 12 Rasmus off paper; Tue 15 autopilot; Thu 17 Bill harmony vs rhythm; Sat 19 rain short; Tue 22 Rasmus blow to the throat; Thu 24 kindergartners; Sat 26 ABBA; Tue 29 quieter not weaker. The 3 reels with words to check by ear (Rasmus "not my voice", ABBA "seeing the smiles", quieter "grabbing") sit Dec 22 or later on purpose.
- **If Deke rejects a piece:** delete that item's 4 posts in Postiz (find by `engineItem` in the week's manifest, `postizPostId`) and set its bank status back to `rendered`.
- **Still open this week:** Mon Nov 16, Fri 20, Sun 22 empty (off-cadence days, left empty). Bank after this: 0 reels and 0 text ready for new weeks after Dec 29 except older rendered items (rehearsal-start-on-time, ear-training, career-do-anything-else, uk-doctors, wa-four-tips-full, wa-tip1). Engine still `live=false`.

## 2026-11-15 (evening): SHORTS, TRIP PACK, RAIN SHORT RENDERED; MINER FIX

- **Review page (private Artifact):** https://claude.ai/artifact/5Hxk51ZbP3vxhHrXWXtgxg (15 pieces, 540p previews, caption text, length, LUFS, platform, needs_deke). Republish from `media/engine/review-2026-11-15/` (`build_review.py`, notes in `review_notes.json`). Nothing written to Postiz, nothing scheduled, nothing uploaded, Deke not emailed. Config `live` still false, `newsletter_live` untouched.
- **Shareable review (for Deke, 2026-11-15 evening):** dekesharon.com/content-review/2026-11-15 (the private link with its token is in `media/engine/review-2026-11-15/deke-review.json`, not in git). The artifact plays video only for Denis, so the 15 540p previews went to Postiz media (media library only, nothing scheduled; URLs in `public-urls.json`) and were posted as an explicit review (new `explicit` flag, commit be1fd21: nothing posts without Approve, no silence deadline). review.py tick does NOT read key 2026-11-15: read the answer with `site_api GET /api/content-review?week=2026-11-15` and schedule only the approved ids by hand. Denis forwards the link himself; no email was sent.
- **Interview Shorts audio cleaned (2026-11-15 evening, Denis OK'd after the Bill A/B):** all 6 Bill and Rasmus Shorts now use ElevenLabs isolation + warmth EQ F via new `engine/clean_audio.py` (isolates only each reel's window, splices into `media/<guest>/audio-clean/<name>-clean.mp4`, original untouched; bank keeps `source_before_audio_clean`). Speech-to-room gain: Bill +2 to +5 dB, Rasmus +2 to +5 dB (Rasmus was already clean). Caught and fixed: the MP3 round trip ran 18 to 27 ms late (lip sync), now measured by envelope cross-correlation and removed per window (within 1 ms). Cleaner audio changes Whisper's hearing: captionFixes added (principal, New MexiChord, Beer Barrel Polka and Hoop-Dee-Doo, by rote, pub fights, 'Not a fight' = best reading, Denis to check by ear). Deke's review page now plays the cleaned 6 (same link). A/B for Denis: https://claude.ai/artifact/HuqvXnMktQgQwKHpThkBA4
- **Croatia coaching reels de-reverbed (2026-11-15 late):** 7 trip reels set `audioClean: true` (render.py cleans the Dropbox window with the approved recipe, caches it in media/engine/clean-windows/, takes captions from the ORIGINAL audio because Whisper misheard the isolated far-mic voice). Speech-to-room 13.5-18.9 dB -> 24.3-27.7 dB. Fixes: smile end 981.30 keeps 'joy'; captions compelling / Dancing Queen / brightness / into their heads. Deke's page updated (same link). Before/after links: media/engine/before-clean/ab-links.json. Commit e105834.
- **Trip pack:** `new-items.json` added to the bank (8 reels + 1 text). Frames viewed every 5 s: coaching clips (0009, 0010) show the student group with Deke at the right edge, so framing `blur43` cropX 480; klapa vlog (0019) `blur43` cropX 160. All 8 rendered, caption sheets checked. Lengths with the 3.5 s card / LUFS: holidays 37.6 / -14.8, just-people 32.1 / -14.9, smile 45.2 / -15.0, autopilot 39.7 / -16.1, ABBA 33.1 / -14.8, kindergartners 37.4 / -14.5, quieter 19.6 / -15.3, klapa 32.6 / -15.1. The 6 coaching reels stay needs_deke; klapa false.
- **Caption decisions to hear (Denis):** holidays cut 1 now ends on "the humanity" (the next words "everyone wants vocal harmony during the [?]" were unclear across 4 hearings: holidays, August, long notes, comments), title changed to "Why every harmony group's Christmas album is its best seller". ABBA shows "seeing the smiles" (source pass) where 2 clip passes hear "seamless smiles". Quieter shows "grabbing the intensity" as all 4 hearings do (may mean "dropping"). Rasmus 2 shows "this is not my voice" (2 passes) where the uploaded caption track has "now".
- **Rain short (option A):** `china-rain-show-must-go-on` in the bank (`engine/batches/trip-pack-2026-11/rain-option-a.json`). Voice: DJI_0061 cuts as planned. Picture: 0057 0:27.5 to 0:52.5 (EXIT title, GOLDEN card lands on "Golden") and 1:32 to 1:39 (skips crowd faces 1:21 to 1:30 and the cameraman at 1:40), then 0058 1:26.4 to 1:29.3 (Deke in the poncho, ends on his smile). No frame of 0060 or 0061. 37.7 s, -14.4 LUFS, needs_deke true.
- **Interview Shorts:** 6 items in `engine/batches/interview-shorts-2026-11/new-items.json`, source = the local finals, framing `stack` (guest tile on top, Deke below), opening label "WITH BILL BIFFLE" / "WITH RASMUS KRIGSTRÖM". Bill: sing-out recruit 30.6 / -14.5, Oktoberfest 36.4 / -13.4, harmony vs rhythm 44.7 / -13.8. Rasmus: get it off paper 47.5 / -14.6, blow to the throat 44.4 / -15.2, Sweden sings 38.0 / -15.1. Trims only where PICKS says (Bill 3 starts on "the war"; Rasmus 1 drops "Um, and some,"; Rasmus 2 drops "um, Um" and one long "uh"). Captions corrected from the uploaded caption tracks (pep talk, New MexiChord, Hoop-Dee-Doo, Deke's "Nice. Nice.", choral singers). All 6 set needs_deke true (guest on camera; Denis can flip). No "president" for Marty Monson and no "Tim Brooks" anywhere (those picks were not made).
- **Render features added (engine/render.py):** `picture` (picture from other clips under the voice source's audio; the voice clip's own picture is never used), framing `stack` (two-up interview tiles stacked, clears the opening label and captions), `captionFixes` (word or phrase swaps backed by the source transcript or the uploaded caption track, recorded per item), `whisperPrompt` (per-item neutral prompt; fixed the unpunctuated rain pass), and `join_split_words` now joins "100" "%" and "600" ",000" (Rasmus 2 and 3 failed the caption gate on those, then passed). `add_items.py` accepts `stack` and checks `picture`.
- **Miner fix (MINER-FIX.md, implemented):** `weekly.py` adds indexed Dropbox trip clips as sources (`add_dropbox_sources`), `mark_in_bank` compares Dropbox items by transcript key, `pick_source` orders 8 newest uploads, then trip clips by words, then back catalogue, and drops anything in config `dropbox_exclude` (0060, 0061). Job file carries `type: dropbox` and path. New `engine/dbx_frame.py` (refuses excluded clips); MINE-PROMPT.md updated. Pingtan bank item given its Dropbox source. **Dry proof** (in memory, sources-dry.json, bank and sources hashes unchanged, no mining, no claude -p): 9 trip clips found, 0009/0010/0019/0048 marked mined via the bank, 0060/0061 never listed, a forced 0061 entry is never picked; order = 5 YouTube uploads, then 0013, IMG_3060, 0001, IMG_3059, 0008.
- **Next up (Denis):** watch the 15 on the review page; decide which go to Deke; flip needs_deke where frames show only Deke; listen to the 4 flagged words.

## 2026-11-15 (afternoon): WEEK PUBLISHED, INTERVIEW THUMBNAILS SWAPPED, PICKS FOR SHORTS + TRIP PACK

- **Week Nov 18 to 24 SCHEDULED** (Denis OK): `plan_week.py publish 2026-11-18` -> 16 posts confirmed; Postiz queue read back: 20 upcoming posts, last on Tue Nov 24. Renders and checks: see the 2026-11-13 section (commit 54ba133).
- **Why the gap happened (Denis asked):** engine `live=false` since early Nov, so no Saturday build; the Nov 18 week waited on a manual render. **Why trip footage was unused:** the refill only mines YouTube uploads (and only when live); 126 trip clips were indexed Nov 3 but only the China Pingtan reel ever posted.
- **Interview thumbnails LIVE (Denis OK):** Bill Biffle "WHAT BARBERSHOP LOST", Rasmus "6% OF SWEDEN SINGS" via Composio YOUTUBE_UPDATE_THUMBNAIL (account youtube_bugre-glop), images hosted at dekesharon.com/yt-thumbs/*-v2.jpg; verified on i.ytimg.com. Builder `media/interviews/review/make_thumbs.py` (face left, text panel right: Denis rejected text over faces). Old thumbnails: `media/interviews/<slug>/current-thumb.jpg`.
- **Picks page:** https://claude.ai/artifact/6FzdVc46XE86jo5oKxGqf8 (source `media/interviews/review/index.html`). Full picks `media/interviews/PICKS.md`; trip pack `engine/batches/trip-pack-2026-11/` (8 reels + 1 text, 6 need Deke; rain short held; MINER-FIX.md).
- **Decided (Denis menu):** Shorts = top 3 each from Bill and Rasmus; McKnight skipped for now (Claude McKnight's own UBN show, needs his OK); rain short = option A (Deke's bus-clip voice over the 0057 rain picture, end on 0058 poncho; no bus picture); trip pack now + miner fix.
- **One Voice Issue 1** ("The last time through", `newsletter/issues/001-last-time-through.json`) sent to Deke for approval; deadline Tue Nov 17 8 PM ET; send Wed Nov 18 8 AM ET if approved (review tick schedules it).
- **In flight:** one helper renders the 6 Shorts + trip pack + rain short (A) and implements the miner fix, then builds a review page. Nothing goes to Postiz without Denis.

## 2026-11-15: ONE VOICE NEWSLETTER BUILT AND LIVE ON THE SITE (nothing sent to subscribers)

- **Built, on main (18148d2 .. da52349), deployed (Railway SUCCESS):** `src/lib/newsletter/one-voice.ts` (format rules, email, archive mapping), `resend-sync.ts`, `/api/newsletters/engine/{sync,test,schedule}` (engine bearer secret), Newsletter card on `/content-review/<key>` (explicit "Approve and send", excluded from "approve all"), `/news` + popup copy weekly, removed false "3,400+" claim, archive shows SCHEDULED issues after send time, reader escapes HTML. **Bug fixed:** `/api/newsletters/issues/public` was blocked by middleware for visitors.
- **Engine:** `engine/newsletter.py` + `NEWSLETTER-PROMPT.md`; `batch.py` drafts before `review.send`; `review.finalize` schedules only on `decisions.newsletter == approve`, else held + email Denis; `review.py tick` (Task "Deke Engine Review", 9 AM + 9 PM) also finalizes stand-alone issues. Own switch **`config.newsletter_live` = false** (off: Deke emails go to Denis, approvals are only logged). Draft job runs `claude -p` least-privilege (Read/Write/Glob/Grep, no skip-permissions; the auto-mode classifier blocked the skip-permissions version).
- **Resend:** segment "One Voice (Deke Sharon newsletter)" `79c5e2c1-964e-4fcd-a126-2c5b858cff5d`; synced 111/111, 0 failures. Click tracking ON for dekesharon.com. Railway vars set: `NEWSLETTER_SEGMENT_ID`, `NEWSLETTER_FROM` = Deke Sharon <news@dekesharon.com>. Reply-to defaults to deke@dekesharon.com (`NEWSLETTER_REPLY_TO`). Resend "unsubscribed" is account-wide (shared with other brands).
- **Tested:** Issue 0 test email delivered to Denis (Resend 01a1df89...); Issue 0 review page live (key `2026-11-24`, private link in `newsletter/issues/000-welcome.json.state.json`, gitignored; ready-to-read email went to Denis); dry approve path logs "would_schedule"; weekly draft job on dry week 2026-11-09 produced a transcript-sourced issue that passed the rules.
- **Issue 0:** `newsletter/issues/000-welcome.json`, send Tue Nov 24 8:00 AM ET, Deke deadline Mon Nov 23 8 PM ET.
- **Decided (Denis menu, 2026-11-15):** replies go to a team inbox Claude reads; Issue 0 goes to Deke once the postal address is in (then set the Railway var, flip `newsletter_live` true, run `python engine/newsletter.py review newsletter/issues/000-welcome.json --key 2026-11-24 --send-at 2026-11-24T08:00:00-05:00`).
- **ISSUE 0 APPROVED BY DEKE (2026-11-15, written reply relayed in session: "Looks great - just please add a 'Hi everyone!' To the start. Fire away!").** "Hi everyone!" added as the first line; re-validated; fresh test to Denis (Resend 01a1dfa7...). Not sent to subscribers: still blocked on `NEWSLETTER_POSTAL_ADDRESS`.
- **ISSUE 0 SCHEDULED (2026-11-15 10:15 ET):** postal address from Denis set as Railway `NEWSLETTER_POSTAL_ADDRESS` (4839 Anza St, San Francisco, CA 94121), verified in the rendered footer; final test to Denis (Resend 01a1dfc6...). `newsletter_live` turned ON (social `live` still off). Resend broadcast **c7ac7f27-8350-413a-a3ea-245b7ff1fd6e**, status scheduled, **Mon Nov 16 08:00 ET** (13:00 UTC), segment One Voice, 111 readers, 0 sync failures; verified via Resend get-broadcast. Issue 0 archived on /news once sent. Stand-alone state closed (`status done`), so the review tick will not touch it.
- **Next:** Mon Nov 16 after 8 AM: confirm sent, check bounces, unsubscribes, spam complaints, Skool clicks; read replies (deke@dekesharon.com until reply.dekesharon.com DNS exists). Issue 1 needs the social engine `live` (weekly draft rides on the Saturday run) or a hand-built issue.
- **Reply inbox (half done):** Resend receive-only domain `reply.dekesharon.com` created (id 39dc01c9-e5c2-453b-84af-e78480082a09, not verified). Needs 2 Cloudflare DNS records on dekesharon.com: MX `reply` -> `receive.forge.rmta.net` priority 10, and TXT `resend._domainkey.reply` = the DKIM value shown in Resend (get-domain). The auto-mode classifier blocked reading `CLOUDFLARE_API_TOKEN`, so Denis adds them or allows it. Then: verify-domain, set Railway `NEWSLETTER_REPLY_TO` = deke@reply.dekesharon.com, read replies with Resend list-received-emails. Until then replies go to deke@dekesharon.com.
- **Blockers (Denis):** (1) postal address -> Railway var `NEWSLETTER_POSTAL_ADDRESS` (schedule refuses without it); (2) the 2 DNS records above; (3) weekly issues need the social engine `live` true (it is paused, Postiz runway ~3 days).

## 2026-11-15: FAVICON + WEEKLY NEWSLETTER "ONE VOICE" PLANNED (nothing built or sent)

- Plan page (republish here): https://claude.ai/artifact/VK6mq8AuXARzV6owRpkMgg (source `newsletter/plan.html`).
- Facts: site favicon is the stock Next.js one (25,931 bytes). EmailSubscriber has 127 rows, 111 newsletterOptIn, first signup 2026-03-10; NewsletterIssue has 1 empty DRAFT, nothing ever sent. dekesharon.com verified in Resend (click and open tracking off); DMARC p=none and SPF present. /news page says "One Voice, monthly"; the draft says "The Arrangement".
- Proposed: favicon "D with a chord" (3 concepts on the page). Weekly One Voice, Wed 8 AM ET, a 3-minute read built from the engine's weekly social theme; uses only Deke's on-record words; 1 Skool link per issue; Resend Broadcasts plus segment sync; review tab on Deke's existing weekly page. Issue 0 Tue Nov 24, Issue 1 Wed Dec 2.
- **Decisions locked (Denis, 2026-11-15 menu):** favicon = D with a chord (3 dots drop out under 32px); deploy = newsletter lane inside the content engine (same Saturday run, a Newsletter tab on Deke's review page); name = One Voice; approval = an explicit Deke yes for EVERY issue (no silence-as-yes; no yes by Tue noon ET means the issue is held and Denis is alerted).
- **Blocker (Denis):** postal address for the CAN-SPAM footer.
- **DONE 2026-11-15: favicon LIVE.** Commit 0a41cf5 on main; Railway deployment 53b47842 SUCCESS (auto-deployed from the GitHub push; the deke service is GitHub-connected, so no `railway up`). Verified live: /favicon.ico 3,831 bytes (was 25,931), icon.svg, apple-icon.png 180 and manifest.webmanifest all 200, and the page head links all three. Generator: Pillow script (D 16-48 without dots, 180/192/512 with dots).
- **Earlier next-up list (favicon now done):** (1) favicon set in `src/app/` (icon.svg, favicon.ico 16/32/48, apple-icon 180, 192/512), commit to main, `railway up` from a fresh worktree, verify /favicon.ico is no longer 25,931 bytes. (2) Newsletter wiring: Resend segment sync plus signup hook, click tracking on, template restyle, engine lane, /news copy "Every Wednesday". (3) Issue 0 for Tue Nov 24.

## 2026-11-13: WEEK OF NOV 18 TO 24 BUILT FOR DENIS'S OK (night job, nothing sent to Postiz)

- **2026-11-15: RENDERED, waiting for Denis's OK (nothing written to Postiz, nothing scheduled, Deke not emailed).** RENDER-MORNING steps 1 to 9 ran after the lab day render handed back the GPU (12:04). Validator: 0 REJECTED; step 9 dry run ok=True, 0 errors, 0 rule problems.
  - Reels (all on the Nov 3 standard: no opening label because none is a series, bed at 0.05 under the voice swelling to about -21 LUFS on the Total Vocal card, silence-snapped cuts, captions transcribed from the clip, contact sheet looked at): `tmn-do-what-youre-amazing-at` 44.7 s, -14.8 LUFS; `rehearsal-best-rehearsal-is-a-performance` 22.7 s, -14.6 LUFS; `tmn-four-songs-four-videos` 36.6 s, -15.1 LUFS. Files in `media/engine/renders/` (+ `-captions.jpg`).
  - Fixed: the first four-songs render opened on the tail of "time" ("I'm it's not about...") and dropped "recordings". Long-form Whisper had stretched 5 word times over pauses; corrected them in `media/engine/transcripts/-zSnIm_XyKk.words.json` (evidence in its `corrections` key, original in `.bak-2026-11-15`), segments now [296.12, 311.66] + [324.50, 341.78], validator PASS, re-rendered clean. Post caption on amazing-at changed to "you're thinking about this all wrong" (his words).
  - Optional, Denis's call: the rehearsal reel's 4:3 framing cuts off the source's own blue text boxes at the right edge (same as the Oct 27 render Deke saw); `blur169` would show them whole. The amazing-at reel shows the episode's own titles above our captions in the first seconds.
  - Page republished with playable previews (v3): https://claude.ai/artifact/VwhMamauXHtmdGUtDe8nef (`build_page.py` now skips new items already in the bank and adds `previews/`). Its reply-by line still says 9 PM ET Sun Nov 15.
  - **Step 10, only after Denis's OK:** `python -X utf8 engine/plan_week.py publish 2026-11-18` (from `C:\Users\lafla\claude_projects\deke`). Queue runs out after Tue Nov 17, so publish by Tue evening.

- Done: 16-post week (Wed Nov 18 text, Thu 19 reel "do what you're amazing at" from TMN Pioneer -zSnIm_XyKk (Denis swapped out ear-training for the guest-name issue), Sat 21 best-rehearsal reel, Mon 23 text, Tue 24 reel "four songs, four videos" from the same episode) in `engine/batches/2026-11-18-deke-plan`; page https://claude.ai/artifact/VwhMamauXHtmdGUtDe8nef (republish there); morning steps in `RENDER-MORNING.txt` (transcribe, snap, add, render 3 reels, verify) before `plan_week.py publish 2026-11-18`.

## 🆕 2026-11-11: RASMUS KRIGSTROM IS PUBLIC ON DEKE'S YOUTUBE (done)

- **Live:** https://www.youtube.com/watch?v=z0Rs7jkE8OA (57:38, Deke's channel UCTuZ5LxQIjLK-CJBy0onT_Q). Postiz retry published it unlisted at 6:01 AM ET. Denis: Deke and Rasmus approved, make it public; switched 2026-11-11 9:54 AM ET via Composio YOUTUBE_UPDATE_VIDEO (account youtube_bugre-glop).
- **Captions:** corrected 911-cue SRT (git blob 4b4e201, pulled from GitHub at commit 3ead512, hash checked) attached as standard track "English" before the switch. YouTube's auto (asr) track still exists alongside it.
- **Verified after the switch:** privacy public, caption true, title, description, 23 chapters, 13 tags and custom thumbnail intact, watch page HTTP 200, oEmbed returns the title under Deke Sharon.
- **Open:** caption listen list (5:34, 17:55, 26:16, 29:09, 32:08, 44:08, 49:19) never confirmed by ear. Branch deke/rasmus-live-intro still not merged to main.

## 🆕 2026-11-10 (afternoon): DEKE'S INTRO ADDED TO THE RASMUS VIDEO (review page updated, nothing uploaded)

- Deke sent an intro (`media/inbox/Intro for Deke and Rasmus .mp4`, 46 s, 1024x576 phone clip, VFR). Copied to `media/rasmus/intro/deke-intro-raw.mp4`; used in full (0.15 to 46.0 s), nothing cut.
- **New final:** `media/rasmus/edit/rasmus-krigstrom-deke-youtube-final.mp4` (57:38, 1080p30, 3.2 GB, -15.5 LUFS; intro -15.8). Bill's layout exactly: splash -> Deke intro (scaled to 1080p, "Deke Sharon / Total Vocal" plate 1-7 s, Maliboom ducked 0.075 and ending with his last line) -> edit -> outro. Built by `engine/rasmus/assemble_final.py` (now Bill-style with intro). Old no-intro final `rasmus-krigstrom-deke-final.mp4` kept, superseded.
- **Captions:** `rasmus-krigstrom-deke-youtube-final.en.srt`, 911 cues (15 for the intro). Opening re-transcribed from the final: audio and captions agree within ~50 ms. Fixes: "non-North American" kept whole; "talk to him about why is Sweden so singy" (solo re-pass p 0.99, first pass said "them").
- **Package refreshed:** `total-vocal-skool/rasmus-krigstrom-2026-11/` (video hardlink to the new final, new .srt, UPLOAD-STEPS chapters: 0:00 Deke introduces Rasmus, 0:49 in his own words, rest +45.9 s).
- **720p copy for Postiz:** `media/rasmus/edit/rasmus-krigstrom-720.mp4` (595 MB at Bill's bitrate; the first 909 MB encode was replaced).
- **Captions:** Denis asked about burned-in captions; chose to keep the CC track (same as Bill; deke-video rule: no burn-in on long-form YouTube).
- **Thumbnail (Denis: webcam frame "looks terrible", wanted positive and fun):** frame 1:02 of Ringmasters' own 4K "Let's Live it Up" video (zd9W-EyJ3Fw), Rasmus laughing, eyes open, sharpest frame picked. Built by `engine/rasmus/make_thumb.py` (Bill's layout, takes a crop box). Option B (ringmasters.se studio headshot) was offered and passed over. Instagram needs a login, so it wasn't searched.
- **Review page (v4, both thumbnail options):** https://claude.ai/artifact/4AAcLrYKLVPPXx1rHX3LAF
- **Upload:** Postiz post cmwb4m4g... for 2026-11-10 3:24 PM ET FAILED: "YouTube's daily upload quota is exhausted". Denis chose to retry at 6:00 AM ET. **Rescheduled: Postiz post cmwb5hyu40o70pq0792zel9pv, 2026-11-11T11:00Z, unlisted, state QUEUE** (title, 13 tags, thumbnail verified via Postiz MCP).
- **Captions staged:** SRT committed (blob 4b4e201, branch deke/rasmus-live-intro, commit 6d72843); attach via Composio YOUTUBE_UPLOAD_CAPTION_TRACK (account youtube_bugre-glop) once the video exists. YOUTUBE_LIST_CHANNEL_VIDEOS mine=true returns 403; use YOUTUBE_LIST_PLAYLIST_ITEMS on UUTuZ5LxQIjLK-CJBy0onT_Q instead (works).
- **Follow-up:** calendar event 2026-11-11 7:00 AM ET "Rasmus video: check it's up, attach captions, send Deke the link".
- **Next:** verify upload -> attach captions -> Denis sends Deke the unlisted link -> public when Deke says yes. Branch deke/rasmus-live-intro not merged to main.

## 2026-11-10: RASMUS KRIGSTROM INTERVIEW EDITED FOR YOUTUBE, BILL BIFFLE RECIPE (review page, nothing uploaded)

- **Denis:** edit the Nov 9 Skool live with Rasmus "in the exact same manner as the Bill Biffle interview". Source (downloaded by Denis) moved to `media/rasmus/rasmus-full.mp4` (58:08, 1080p).
- **Review page (republish here):** https://claude.ai/artifact/4AAcLrYKLVPPXx1rHX3LAF (source `media/rasmus/edit/review/REVIEW.html`, publish with the `files` map of the preview mp4 + rev-*.jpg + thumb.jpg in the same folder).
- **Final:** `media/rasmus/edit/rasmus-krigstrom-deke-final.mp4` (56:52, 3.1 GB, -15.5 LUFS): splash-intro-interviews + Maliboom -> 3 Rasmus cold-open clips (bed soft under them, up under the title card) -> title -> conversation -> "Thank you, Rasmus" card + Maliboom tail -> splash-outro. No separate Deke intro (his read-aloud happened before the recording). Sync checked at 9 points (audio <19 ms, picture 1-2 frames, no drift).
- **Cuts:** 9:40-10:16 and 10:54-11:28 (Rasmus's audio drops, troubleshooting); 0-0.4 s grey held on first live frame; Deke solo 55:44-55:47 (Rasmus's camera off); ends on "Yes, we should." before Denis's "ministers of song" wrap-up. Denis's own question at 49:06 kept (answers depend on it).
- **Captions:** 896 cues, ~99 timed name/mishearing fixes in `engine/rasmus/build_captions.py`; punctuation text-only pass (`media/rasmus/punct-out.json`, word sequence verified). Listen list on the review page (5:34, 17:55, 26:16, 29:09, 32:08, 44:08, 49:19).
- **Package:** `total-vocal-skool/rasmus-krigstrom-2026-11/` (video hardlink, .en.srt, thumbnail from 53:59 smile, UPLOAD-STEPS.txt with title/description/22 chapters/tags). Title: "Rasmus Krigström on Why Sweden Sings, with Deke Sharon".
- **Scripts (reusable for the next guest):** `engine/rasmus/` = Bill's recipe with the guest in `edit.json` (build_edit.py, build_captions.py, assemble_final.py, scan_layout.py, retranscribe.py). Bill's per-guest tile tracking not needed: layout is the fixed "big" two-tile one.
- **Next:** Denis reviews -> Postiz upload needs a 720p copy (Bill's path: unlisted first, captions via Composio deke-yt, public after Deke says yes).

## 🆕 2026-11-09: RASMUS LIVE INTRO FOR DEKE (built, not sent to Deke)

- **Page (republish here):** https://claude.ai/artifact/BXYhKLHcpY1yfWU159Gh61 (source `total-vocal-skool/rasmus-krigstrom-live/DEKE-INTRO.html`). Read-aloud opening, full (~60 s) and short (~20 s), with copy buttons. Facts taken only from the cheat sheet. Says baritone now, lead in 2012. Pronunciation "KREEG-strum" is my guess, not checked with Rasmus.
- Made on branch `deke/rasmus-live-intro`, nothing committed.

## 🆕 2026-11-09: RASMUS CHEAT SHEET FOR DEKE (built, not sent to Deke)

- **Page (republish here):** https://claude.ai/artifact/EAFkYyMCD5PUvUBHhBWDXR (source `total-vocal-skool/rasmus-krigstrom-live/DEKE-CHEAT-SHEET.html`). One-page PDF beside it for forwarding.
- **Found:** ringmasters.se/about lists Rasmus as baritone as of 2026 (Emanuel Roll moved to management, Victor Nilsson of Lemon Squeezy joined). He sang lead in 2012 (AIC, Zero8 Japan bio). The Skool post and today's Postiz promo say "sings lead" / "lead of Ringmasters". The sheet warns Deke. Posts not changed.

## 🆕 2026-11-09: SAME-DAY PROMO FOR THE DEKE + RASMUS LIVE (accepted by Postiz for 9:13 AM ET; going live NOT verified, Denis closed the session and skipped the check)

- **Live:** today 1 PM Toronto on Skool. Denis asked for one post to all of Deke's channels, reviewed it, then chose to post without X. Deke did not see it first.
- **Sent:** Postiz posts for Instagram, Facebook, LinkedIn, Threads, YouTube, TikTok, 2026-11-09T14:13Z; ids in `publish-manifest.json`. X left out on Denis's call.
- **Preview page (republish here):** https://claude.ai/artifact/Sys7rh2WkWdLhQTEAJeHjo (source `total-vocal-skool/rasmus-krigstrom-live/promo-2026-11-09/PREVIEW.html`).
- **Assets:** same folder. `card-4x5.jpg` (Instagram, Facebook, LinkedIn, Threads, X), `deke-rasmus-live-today.mp4` (10 s, -21.1 LUFS, YouTube Short + TikTok), `publish-manifest.json`.
- **Checks:** Rasmus = lead in the 2012 lineup, per ringmasters.se/about. Denis wrote "November 11th" for the card; calendar and Skool post say today, so the card says November 9.

## 🆕 2026-11-05: BILL BIFFLE IS PUBLIC ON DEKE'S YOUTUBE (done)

- **Live:** https://www.youtube.com/watch?v=i2b5hnv0vjs (39:30, Deke's channel UCTuZ5LxQIjLK-CJBy0onT_Q). Postiz published it unlisted at 6:00 AM ET. Denis confirmed it is approved and asked for public; switched 2026-11-05 ~7:35 AM ET via Composio YOUTUBE_UPDATE_VIDEO (account youtube_bugre-glop).
- **Captions:** corrected 597-cue SRT attached as standard track "English"; YouTube's auto track still exists alongside it (which one viewers get by default not checked in a player). Verified after the switch: privacy public, caption true, title, description, chapters, tags and thumbnail intact, watch page HTTP 200.
- **How the file reached Composio:** workbench pulled the SRT from GitHub (git blob 7fc724d checked), `upload_local_file` gave the s3key, YOUTUBE_UPLOAD_CAPTION_TRACK took it. Reuse this for future caption uploads.
- **Open:** caption listen list from 2026-11-03 ("Tim Brooks", "floodlights") never confirmed by ear.

## 2026-11-04: BILL BIFFLE FINAL WITH DEKE'S INTRO (scheduled in Postiz for Thu Nov 5, 6:00 AM ET, unlisted)

- Denis said "post it". Dropbox is over quota (200 GB of 9.25 GB) so no Dropbox link; Composio YouTube upload quota exhausted; cloudflared download blocked by session rules. Spaces/Supabase S3 remotes hold ClinikPro clinic data: never use them for Deke.
- Postiz took a 720p copy (media/bill-biffle/edit/bill-biffle-720.mp4, 401 MB). First post (cmw2ioaev...) errored: "YouTube's daily upload quota is exhausted". Rescheduled: Postiz post cmw2j5qrf0hhml808dife0mb0, 2026-11-05T11:00Z, unlisted, thumbnail, tags (publisher now sends tags as {value,label}).
- Done 2026-11-05 (see above): post published, captions attached, video public.

- Deke recorded an intro (media/inbox/billbiffle-intro-from-deke.mp4, 1:29). Denis: cut Mo Field from it (Mo half stays out), post only the final, use the usual Total Vocal intro/outro + music (ACE barbershop bed dropped: "no time, would sound bad").
- Intro trimmed 0.30-54.465 + 80.33-88.72 ("So enjoy this discussion. Well, what am I talking about this for?"), verified by transcription.
- Final `media/bill-biffle/edit/bill-biffle-deke-youtube-final.mp4` (39:30): splash-intro-interviews-4k + Maliboom bed (0.30, ducked 0.075 under Deke, fades with the bed) -> Deke intro with "Deke Sharon / Total Vocal" plate -> edit -> thank-you card + last 10 s of Maliboom -> splash-outro-interviews-4k. -15.4 LUFS. Built by engine/bill_biffle/assemble_final.py. Captions 597 cues incl. Deke's intro. Chapters shifted +66 s (0:00 Deke introduces Bill).
- Package refreshed in total-vocal-skool/bill-biffle-2026-10/ (video, .en.srt, thumbnail, UPLOAD-STEPS.txt, manifest with mediaUrls placeholder).
- Upload path: Postiz /upload is capped (~100 MB, 1.56 GB failed); publisher now supports item.mediaUrls via POST /upload-from-url and item.privacy. Needs a public temp URL (Dropbox temporary link after rclone upload to dropbox:Bill Biffle YouTube/). Captions via Composio deke-yt (youtube_bugre-glop), verified = Deke's channel UCTuZ5LxQIjLK-CJBy0onT_Q. Denis's Google login cannot open Deke's channel in YouTube Studio.
- Rasmus Krigstrom live cover: total-vocal-skool/rasmus-krigstrom-live/ (1920x1080 + 1460x752; Rasmus = lead, Ringmasters, 2012 champions; photo from ringmasters.se "ras", Denis to confirm).

## 2026-11-03 (late): BILL BIFFLE INTERVIEW EDITED FOR YOUTUBE (review page, nothing uploaded)

- **Denis:** pull the Oct 30 Skool live with Bill Biffle, edit to only Deke and Bill, closed captions, a few opening clips, "extremely respectful"; post on YouTube.
- **Source:** Skool post "Bill Biffle, past Barbershop Harmony Society president, with Deke and a Bonus!" (Mux HLS, 72.9 min, 1080p), pulled through Denis's logged-in Chrome tab (token never left the browser) to `claude_projects/downloads/`, muxed to `media/bill-biffle/bill-biffle-full.mp4`.
- **Bill's title (primary source nmchords.com director bio):** BHS International President 2009-2010; certified Sound and Singing judge 1981-2003; directed the New MexiChords (Albuquerque). Note: bio says joined 1976, Bill says 1975 on camera, so no join year in copy.
- **Edit (38:19):** cold open of 3 Bill clips (31:18 harmony vs rhythm, 23:03 songs I don't know again, 17:42 New MexiChord pep talk), title card, conversation 0:58.5 to 38:41.15 kept in full (Deke + Bill side by side via per-second tile tracking; Deke solo 11:47-12:21 while Bill's camera was off; 2 s held frame at 4:42), end card "Thank you, Bill" + skool.com/deke. No music. -16.4 LUFS. Mo Field segment 38:42-72:55 set aside (possible separate video).
- **Captions:** `media/bill-biffle/edit/bill-biffle-deke.en.srt`, 578 cues (2 x 42 chars), 71 source-checked name fixes; punctuation restored text-only (word sequence verified unchanged). Listen list: 10:36 "the stage ... Tim Brooks", 18:15 "floodlights".
- **Scripts:** `engine/bill_biffle/` (track_tiles.py, resolve_layout.py, build_edit.py, build_captions.py). Media under `media/bill-biffle/` (gitignored).
- **Review page:** https://claude.ai/artifact/98FRtXgF7u8bGuQqKoF7nY (source `media/bill-biffle/edit/REVIEW.html`, republish there).
- **Denis chose:** unlisted first, Mo Field segment left out, connect Deke's channel in Composio.
- **Postiz upload FAILED** (1.56 GB, `fetch failed` on /upload, likely size limit); nothing was queued. `postiz-publish.mjs` now supports `item.privacy` (public/unlisted/private).
- **Composio `deke-yt` (youtube_bugre-glop) connected 2026-11-03**, but every call returns 403 `quotaExceeded` on Composio's shared YouTube app (resets midnight Pacific). Channel identity not yet verified. Caption tool: YOUTUBE_UPLOAD_CAPTION_TRACK.
- **Denis uploads manually:** package in `total-vocal-skool/bill-biffle-2026-10/` (video, .en.srt, thumbnail from the 38:42 smile, UPLOAD-STEPS.txt with title/description/tags). Video is gitignored.
- **Next:** after Denis uploads unlisted, verify on YouTube (video + caption track) once Composio quota resets; Deke approves, then public.

## 🆕 2026-11-03 (night): FOOTAGE NOW WORKS ONLINE, STRAIGHT FROM DROPBOX (no media drive)

- **Denis:** "This should all be done online. Forget about the drive repair." D: is out of the footage path.
- **How:** `engine/dropbox_stream.py` serves the shared folder "TotalVocal Skool" over a local HTTP port with rclone (no file cache); ffmpeg and Whisper read from it and pull only the bytes they need. Proof: 6.7 s cut from the middle of a 2.9 GB China clip = 31 MB moved, 11 s.
- **Indexer:** `engine/index_dropbox.py` (probe + transcribe each new trip clip; DJI .LRF preview audio when present; temp WAV deleted) → transcripts `media/engine/transcripts/dbx_<folder>_<file>.words.json/.txt`, index `engine/state/dropbox-index.json` (length, shape, speech level, first line). `--list`, `--only <folder>`, `--limit n`; lock `engine/state/dropbox-index.lock`. Excludes `deke-media/` and `Deke card68 masters/`.
- **Renderer:** source type `{"type":"dropbox","path":"China/..."}` in bank items. render.py pulls only the window around the cuts (±3 s, max 15 min span) as a temp 1080p file, then the usual pipeline. Tested end to end on the China selfie (0048): 65 s, QA pass, test removed. Validator (add_items.py) and MINE-PROMPT.md know the new type.
- **Autopilot** (scheduled task DekeDropboxAutopilot, every 6 h, unchanged trigger): no longer pulls files; runs the indexer (max 40 clips per run) and emails what was indexed. State moved to `engine/state/dropbox/`. `dropbox-ingest.mjs` and the D: ledger are retired.
- **Backfill started 2026-11-03 ~18:15:** all 126 trip clips (China 24, Croatia 85, Singapore 17); log `engine/state/dropbox/backfill-2026-11-03.log`.
- **⚠️ For Denis:** `TotalVocal Skool/deke-media/` inside Deke's Dropbox holds 108 GB of duplicate trip clips our old pull process copied back into his Dropbox. Safe to delete (originals untouched); not deleted, waiting on Denis.
- Known older issue seen in the test: captions spell "ACAPELLA" as Whisper hears it.

## 🆕 2026-11-03 (evening): FOOTAGE PICK LIST FOR DEKE (pre-cut checkboxes)

- **Deke asked:** "Can you feed the footage I've sent you into this as well? The Too Many Notes that I've shot?"
- **Found the "5 Too Many Notes takes":** they are the 2025 season on his YouTube (filmed at Camp A Cappella): -zSnIm_XyKk Pioneer, 723-8K0DweA How Much Should We Charge, 5vYndnic4VM Remote Groups, J75D3PhzzL0 Rehearsal (already mined), _EmgIR2OnKo Big Bands. 4 of 5 never cut. Older 2014-2021 teaching videos are also Too Many Notes ("Questions from Too Many Notes viewers").
- **Cut list page (A + B, Denis's call):** https://claude.ai/artifact/6HWMgL31g1fcnoBfSHtrbW (source `engine/footage-picks/CUTLIST.html`, built by `python engine/footage-picks/build_cutlist.py engine/footage-picks/yt-channel-2026-11-03.jsonl`; publish with `url` + files map of `thumbs/`). A list (ticked, our plan): 4 unused TMN 2025 episodes, Sing Like A Trumpet, Creative Vocal Arranging in 4 Steps, More Women Than Men Sing Barbershop, China rain concert (DJI 0057-0061, thumb from 0058 poncho). B list (10 extras): Flute, Harmonica, So You Think You Can't Sing, Why Doesn't Everyone Sing, Arranging for Women's Voices, Maximizing Rehearsal Time, Directors Listen Up, Mic Technique, Annabelle Ye, Tom career. Answers in artifact db doc `picks/deke` = {skip, add, note, updatedAt}; fallback "Copy my list" button.
- **Rules from Denis (saved to memory feedback_client_pages.md):** never ask Deke on a client page for footage we couldn't find (it makes Denis look disorganised); give a decided A list + short B list, never the full catalogue. The 90-item catalogue version was removed.
- **Dropbox access:** Denis's account only. From Deke it holds just the shared "TotalVocal Skool" folder (China, Croatia, Singapore, card68 masters, arrangements, Sing-Off beds). Not Deke's whole Dropbox. Quick hits / music cut / Robert Plant footage are not in it, not in Drive, Gmail, local disks; no Dropbox shared links exist. Ask Denis, not Deke.
- **Next:** Denis shares the page with Deke as Editor. When answers arrive: queue A minus skips plus B adds into the engine (mine with MINE-PROMPT.md, render), then a contact sheet.

## 🆕 2026-11-03: NOV 9 WEEK SCHEDULED + WHATSAPP RECIPE (closed out)

- Denis: assume Deke accepts everything. **Scheduled:** week of Nov 9 (16 posts, `engine/batches/2026-11-09-deke-plan`) and tip 4 on Tue Nov 17 (4 posts, `engine/batches/2026-11-16-tip4`). Postiz holds 31 Deke posts through Nov 17. Denis posts the full 4-tips video in Skool by hand Mon Nov 9 (`C:\deke-media\engine\renders\wa-four-tips-full.mp4`).
- **Recipe (reproducible):** `engine/RECIPE-WHATSAPP.md` (Claude) and https://claude.ai/artifact/WESuEiob9vuT3aw6hB9Dg7 (Denis). Trigger "new Deke WhatsApp video"; inbox `C:\deke-media\inbox`. New scripts: `intake.py`, `plan_week.py` (plan/publish with Postiz confirmation), `verify_endings.py`. Saved to memory (project_whatsapp_recipe.md).
- Media root is now `deke/media` inside this project (moved from C:\deke-media at Denis's request; `/media/` in .gitignore and .railwayignore). Every engine script, the bank, manifests and the recipe point there; scripts fall back to `<repo>/media`. Inbox: `deke\media\inbox`. D: still needs Denis's repair decision.
- Deke page: https://claude.ai/artifact/RSoNaaDxHEHskSLiv76Hjg. Open question for Deke: are the Sing-Off beds cleared for social.

## 🆕 2026-11-01: GO-LIVE PREP FOR THE WEEK OF NOV 2 (contact sheet for Deke, nothing sent)

- **Denis:** "go live on the Deke queue" and send Deke a contact sheet he can improve today.
- **Week of Nov 2 = the 5 built Nov 9 pieces moved one week earlier** (engine priority picks exactly these): Mon text "Great on Tuesday, flat on Saturday" (FB, Threads; J75D3PhzzL0 8:50), Tue China Pingtan reel (IG/FB/YT/TikTok; Deke's phone footage; flagged for Deke's yes: shows other groups), Wed text one-day sings (LinkedIn, FB; NixffPanZ6s 23:47), Thu UK doctors reel (NixffPanZ6s 19:02), Sat music-career reel (NixffPanZ6s 2:37). 16 posts.
- **Contact sheet:** `engine/contact-sheets/2026-11-02.html`, private Artifact https://claude.ai/artifact/73qBXtNYj3ZKLYvNeNZcfU (republish there; Share it before sending to Deke). Stills, captions, sources, plus 10 swap-in candidates A to J (A-D rendered, E-I need a cut, J = "Creative Vocal Arranging in 4 Steps", 54K views, moment not picked). Generator: session scratchpad `build_sheet.py` (not kept in repo).
- **Read-only checks:** Postiz queue 0 posts next 21 days. ENGINE_REVIEW_SECRET is in `.env` but NOT on Railway (deke-production / service deke, 27 vars). "Deke Engine Review" task does not exist; Weekly still has the old Sunday trigger (now shows 6:00 after DST), Watchdog shows 7:30. So install-tasks.ps1 was not re-run.
- **Go-live steps (exact commands):** `engine/contact-sheets/GO-LIVE-2026-11-02.md`. Order: send sheet to Deke, run install-tasks.ps1, apply Deke's swaps, flip live, rename the vetoed `batches/2026-11-02` folder by hand (NOT `release`: it would un-veto the 5 vetoed items), `batch.py release 2026-11-09`, `batch.py plan 2026-11-02 --auto` before Mon 7 AM. Review deadline for this week is tonight 21:00 ET; the 21:00 Review task schedules it (silence = yes).
- **Gap:** after this week the bank has 0 text posts; Nov 9 will run short 2 text slots unless the miner adds text.
- **→ DENIS:** steps 1 to 5 of GO-LIVE-2026-11-02.md today.

## 🆕 2026-11-02 (later): THIS WEEK SCHEDULED + DEKE'S WHATSAPP "4 TIPS" VIDEO CUT FOR SKOOL PROMO

- Another session had sent Deke a Nov 2-7 plan (https://claude.ai/artifact/73qBXtNYj3ZKLYvNeNZcfU) with the same 5 pieces as the engine's Nov 9 batch; Deke approved it ("These are great!", one wording tweak). Denis said go: **16 posts scheduled in Postiz for Nov 2-7** from `engine/batches/2026-11-02-approved/manifest.json` (Mon FB moved to 2 PM, Threads noon). Engine Nov 9 batch marked superseded; those 5 bank items = scheduled. Lesson: two sessions planned the same week; always check `engine/batches` and Postiz before planning Deke content.
- Deke's WhatsApp video (`Deke-Whatsapp-message.mp4`, 1:45 vertical selfie, "Choir directors, do you have too much free time?", 4 rehearsal tips) copied to `D:/deke-media/engine/source/`, transcribed, cut into 4 reels (`wa-tip1..4`, 18-28 s, QA pass) + full 1:46 `wa-four-tips-full` (skool_only, never auto-planned). Renders in `D:/deke-media/engine/renders/`. Promo mechanic: full video posted only inside Total Vocal; each public tip caption ends "All four tips in one video, free inside Total Vocal: skool.com/deke". Note: Deke says "choir directors" in his own spoken hook; our copy says a cappella directors.
- Engine: new framing "native" (already-vertical sources), per-item maxSec, skool_only excluded from planning (commit after 9b6b16c).
- **Clipped endings fixed (Denis caught tip 1 cut short):** Whisper word end times run ~0.05-0.2 s early, so cuts clipped the last word ("it", "autopilot", "choir", "club", "backyard"). render.py now snaps each segment end to the quietest 20 ms just after the word (`snap_end`) and records `cut_segments`; verified by re-transcribing each render's last 3 s. Re-rendered all 4 WhatsApp tips + full, and UK doctors + career; the 8 scheduled Postiz posts for Thu Nov 5 and Sat Nov 7 were deleted and re-sent with the fixed files (16 posts total, verified). Nov 9 plan page republished with new preview links.
- **Captions fixed (Denis: "7 pm" captions broken):** render.py now transcribes each finished clip itself (punctuation, no outside words), joins Whisper fragments (7 p.m., warm-ups, t-shirts), drops fillers (uh/um), snaps cut starts and ends to silence without leaking into the next phrase, and writes `<id>-captions.jpg` (one frame per caption) for every render; template DekeShort.tsx shows the newest caption so short ones are not hidden (commit d613b31). Re-rendered 4 tips, full video, UK doctors (start moved to 1143.05 to drop "that"), career; replaced Thu Nov 5 + Sat Nov 7 Postiz posts again (16 posts total, 2 published Mon). China reel captions checked clean. Nov 9 page republished with new previews.
- **Nov 3, two more bad cuts caught by Denis (tip 1 after "time?", tip 3 last word):** quietest-point snapping landed inside words (dip between syllables of "rehear-sal"; "time?" really runs to 3.2 s though Whisper said 2.92). render.py now cuts at the first real silence (voice below room-noise threshold for 100 ms, plus 80 ms natural pause) and fails any render whose cut lands while the voice is in the upper half of his speaking level (commit 4c19fc6). Tips re-rendered (tip 1 hook ends 3.29, tip 3 ends 74.14), verified by transcribing each ending; Nov 9 page republished. This week's scheduled UK/career cuts unchanged under the new rule.
- **Nov 3, polish prototype (Denis: tasteful animation, a cappella bed, better ending):** `my-video/src/Polish.tsx` adds Kicker (small gold "REHEARSAL TIP 1 OF 4" label + hairline, gone by 3 s), MusicBed (HJ_Maliboom_BED1 Sing-Off bed at 0.05 under voice = speech loudness unchanged, swells to about -21 LUFS on the card, fades out), EndSplash (Total Vocal charcoal/gold card with Deke portrait, "ALL 4 TIPS / FREE INSIDE / TOTAL VOCAL", skool.com/deke) replacing the held frame + pill. Off by default; per item `polish`. Preview item `wa-tip1-polished-preview` (skool_only, never auto-planned): before https://uploads.postiz.com/AAzYEgTXyv.mp4 after https://uploads.postiz.com/K6hhZB0Si3.mp4. **Denis chose "apply everything now":** polish (kicker "REHEARSAL TIP n OF 4", Maliboom bed, Total Vocal card) is on all 4 tips (bank `polish` field), re-rendered on C:, frames checked, Nov 9 page republished (v5) with a line asking Deke to say if the Sing-Off beds are not cleared for social (Content ID risk). Full Skool video stays plain.
- **Nov 3: "That is the new standard" (Denis).** Saved to memory (feedback_deke_reel_standard.md). engine/config.json `reel_polish` now applies the Maliboom bed + Total Vocal closing card ("THE FREE COMMUNITY / FOR A CAPPELLA SINGERS / TOTAL VOCAL") to every reel by default; items override with their own `polish` (e.g. series kicker) or `polish:false`; skool_only stays plain. Contact sheet builder `engine/build_contact_sheet.py` (every caption, opening/middle/closing frames, cut points, loudness, checks). Tips contact sheet: https://claude.ai/artifact/KKo3meVfz9nom5FZH4wdvf
- **⚠️ D: drive (media, "Exports") dropped out mid-render on Nov 2 ~6:40 PM; Windows marks it "Full Repair Needed".** Renders now go to C:\deke-media\engine via env `DEKE_MEDIA=C:/deke-media` (bank media paths point there). The scheduled tasks still default to D:. Denis to decide on repair (chkdsk) and a backup.
- **Week of Nov 9 (Denis chose):** plan page for Deke https://claude.ai/artifact/RSoNaaDxHEHskSLiv76Hjg (source `engine/batches/2026-11-09-deke-plan/DEKE-WEEK.html`, built by `engine/build_deke_page.py`). Mon text record-the-last-take, Tue tip 1, Wed text learning-is-asymptotic, Thu tip 2, Sat tip 3 (16 posts, Postiz dry run OK, manifest `engine/batches/2026-11-09-deke-plan/manifest.json`, NOT scheduled). Tip 4 opens the week of Nov 16. Denis posts the full video in Skool Mon Nov 9 (wa-four-tips-full.mp4). Deke replies by Sun Nov 8 9 PM; then schedule with `node scripts/postiz-publish.mjs --manifest engine/batches/2026-11-09-deke-plan/manifest.json`.

## 🆕 2026-11-02: DRY RUN PASSED 11/11, ENGINE STILL OFF (waiting on Denis's "go live")

- Denis ran install-tasks.ps1: tasks Weekly (Sat 7:00), Review (9:00 + 21:00), Watchdog (8:30) registered; ENGINE_REVIEW_SECRET set on Railway (deploy 7e635fa3 SUCCESS).
- Dry run for week dry-2026-11-09: all 11 steps PASS. Denis answered on his phone (4 approve, 1 skip); finalize dropped the skip, 14 posts passed the Postiz dry run; 0 new Deke posts in Postiz, 0 emails to Deke.
- Deke saw the plan and replied: "These are great!" with one tweak: "emotional run around the piano" sounds athletic, use "emotionally powerful run through a song in rehearsal". Applied in bank.json, seed_rehearsal.py, the real Nov 9 manifest; saved as a standing rule in MINE-PROMPT.md.
- Real week 2026-11-09 sits in engine/batches as send_failed (china, uk-doctors, career, tuesday-emotion, one-day-choirs); while live=false it does nothing.

## 🆕 2026-10-31 (later): ENGINE IS OFF UNTIL A DRY RUN PASSES

- **Denis:** nothing goes to Deke until a head-to-toe dry run has passed and he has seen every step. Plan + dry-run scoreboard: https://claude.ai/artifact/JBDS8qE76TDvJhR9tytNNc (source `engine/ENGINE-OVERVIEW.html`, republish there).
- **Master switch `engine/config.json` "live": false.** While false: weekly.py and review.tick only log "paused", batch.publish refuses, every Deke-facing email goes to Denis tagged [NOT LIVE]/[DRY RUN], watchdog downgrades the empty-queue red to amber. Only Denis flips it ("go live").
- **Dry run:** `engine/dryrun.py` (11 steps, `list` / `step n` / `all [--answer approve-all|skip-first]`) and `engine/dryrun.ps1` (pauses before each step). Private workspace: bank-dry.json, batches-dry/, state-dry/ (env DEKE_ENGINE_DRY=1); site key `dry-<week>` with a DRY RUN banner (site commit 64e85ff, deployed SUCCESS). Report: `engine/state-dry/dryrun-report.json`.
- **Results 2026-10-31:** steps 0, 2, 3, 4 PASS; step 1 FAIL only because ENGINE_REVIEW_SECRET is not on Railway (Claude blocked from writing secrets); steps 5-10 wait on it. Dry run caught: re-mining a hand-mined video (fixed 344045e).
- Railway note: replaced deployments show as FAILED (SIGTERM on swap), not crashes.
- **→ DENIS:** run `engine/install-tasks.ps1` (safe while off), then `engine/dryrun.ps1` or say "continue the dry run"; at step 6 tap the buttons in the [DRY RUN] email; when all pass, say "go live".

## 🆕 2026-10-31: DEKE APPROVES EACH WEEK (replaces standing approval)

- **Decision (Denis):** weekly cycle. Saturday the engine builds next week and emails Deke a private review link; he taps Approve or Skip per post; Sunday 9 PM the engine schedules everything not skipped. **No answer = everything posts** (Denis's choice). Reminder to Deke Sunday ~7-9 AM. Skipped items are never offered again (bank status skipped_by_deke). `engine/config.json` approval_mode = "deke".
- **Site (live, commits 102535d + retry fix, Railway auto-deployed from GitHub push, SUCCESS):** page `/content-review/<week>?t=<token>` (noindex), API `POST/GET /api/content-review` (engine bearer `ENGINE_REVIEW_SECRET`), `POST /api/content-review/<week>` (Deke's token). Stored in AgentMemory (agentId content-review), no schema change. `origin` remote added = GitHub The-Agent-Factory/deke.
- **Engine:** `engine/review.py` (send / tick: remind, finalize, retry unsent), batch.py routes deke mode to review, weekly.py plans one week at a time, watchdog runs review.tick as catch-up. Previews uploaded to Postiz media (public URLs, verified streaming).
- **Week of Nov 9 is built** (China reel, UK doctors, music career, 2 text) and dry-run passed; status send_failed until the Railway secret exists.
- **→ DENIS: run `engine/install-tasks.ps1` again.** It moves Weekly to Saturday 7 AM, adds "Deke Engine Review" (9 AM + 9 PM), and sets ENGINE_REVIEW_SECRET on Railway (Claude was blocked from writing secrets). The next review check then emails Deke the Nov 9 link automatically. Tell Deke the email is coming.

## 🆕 2026-10-30: ENGINE REPAIRED, NOV 2 WEEK VETOED, CHINA REEL QUEUED

- Deke (WhatsApp Oct 30): frustrated his NEW footage sits unused (5 Too Many Notes takes, quick hits, a closely cut video with music, China). Likes the repurposed old videos and the Facebook text posts ("huge win"). Wants useful content, not daily small talk; success = engagement. Draft reply for Denis asks him to resend the backlog folder link.
- Both engine tasks are installed (Denis ran install-tasks.ps1). First Sunday run: Nov 1, 7:00.
- `engine/bank.json` was found zero-filled (laptop shut down mid-save Oct 27); watchdog crashed on it Oct 30. Rebuilt from `seed_rehearsal.py` + `state/mined-NixffPanZ6s.json` + renders; corrupt copy kept in `state/`. All engine writes now go through `common.safe_write_json` (fsync, validate, `.bak`).
- Nov 2 week: all 16 posts were removed from Postiz. Denis: on purpose, keep off. Batch marked vetoed; its 5 items are status vetoed (not reused automatically).
- China: card68 reel C added as `china-pingtan-judging-day`, priority 10, caption rebuilt from Deke's own words (the Oct caption line "every room has a sound waiting" was not his). Denis approved queuing it. Goes out in the Nov 9 week.
- Monday numbers promised to Deke: Skool members are tracked; per-post reactions/comments are NOT wired into the engine yet.

## 🆕 2026-10-27: DEKE CONTENT ENGINE (runs on its own once the tasks are installed)

Denis asked for a system that keeps Deke posting without him chasing it. Root cause of every dark spell (July, early Oct, Oct 26 on): each batch waited on a manual go. Proof posting works: Skool 215 → 302 members during the 2 weeks the Oct 19 batch ran (+4 in the dark week before).

- **Overview for Denis (republish to this URL):** https://claude.ai/artifact/JBDS8qE76TDvJhR9tytNNc (source `engine/ENGINE-OVERVIEW.html`).
- **Decision locked (Denis, 2026-10-27): STANDING APPROVAL.** `engine/config.json` approval_mode = standing. The weekly run schedules each week itself, 7+ days ahead, and emails the list. Denis vetoes by deleting a post in Postiz. needs_deke items (guest speaking, third party, minor, unconfirmed event) never auto-post.
- **Engine (`engine/`):** `bank.json` (clips + text, each with sourceNote), `render.py` (ffmpeg base + Whisper words + Remotion `EngineShort` comp in `my-video`, QA size/length/LUFS), `render_queue.py`, `batch.py plan|publish|release <monday>` (uses `scripts/postiz-publish.mjs`, channel ids pinned), `watchdog.py` (daily, Resend email when red, Monday summary, `state/status.json`), `weekly.py` (preflight → new YouTube uploads → refill bank to 6 weeks via headless `claude -p` + `MINE-PROMPT.md` + `add_items.py` validator → render → plan next 2 weeks → watchdog), `transcribe.py` (faster-whisper large-v3 local), `words.py`.
- Media: `D:/deke-media/engine/{yt,transcripts,bases,renders}`.
- **Scheduled:** week of Nov 2, 16 posts (3 rehearsal reels × IG/FB/YT/TikTok + 2 text × FB/Threads/LinkedIn), verified in Postiz. Fixed same day: 3 TikTok captions had #choirdirector, deleted and re-sent with #acappelladirector; validator now bans it.
- **2026-10-29 (card 182, Denis confirmed the Nov 2 week):** re-verified live in Postiz: all 16 posts in QUEUE on Deke's 6 channel ids (no X), 0 duplicate slots, 0 on other brands. Nothing re-sent. Proof: `jobs-1029/morning/card182/live.json`.
- **Bank:** 10 reels + 4 text (rehearsal video J75D3PhzzL0, interview NixffPanZ6s cropped to Deke's Zoom tile), 2 held event posts.
- **Blocked by this session's permissions (not worked around):** registering Windows tasks, launching headless `claude -p`. → **DENIS: run `engine/install-tasks.ps1` once** (Deke Engine Weekly, Sun 7:00; Deke Engine Watchdog, daily 8:30). The headless miner is untested until its first Sunday run; watchdog emails if it fails.
- **Waiting on Denis:** (1) link to Deke's backlog (5 Too Many Notes takes, quick hits, Robert Plant footage): not in Dropbox, Drive, Gmail or local disks, likely in WhatsApp. (2) times for Oct 29 rehearsal live and Nov 6 video-critique live, then flip `needs_deke` false on the two event items. (3) whether to fill Oct 28 to Nov 1 (nothing scheduled).
- Not done yet: China rain-concert "persistence" short and Robert Plant / Home Free style piece (Deke's asks); Skool posts stay manual.

## 🆕 2026-10-26: SOME VOICES PARTNERSHIP OUTREACH (draft in Gmail, Denis to send)

- Some Voices (somevoices.co.uk): non-audition contemporary choir, founder Laura Howe (London 2010), co-MD Curtis Stansfield, 2,500+ members, ~35 UK cities + Amsterdam, Berlin, Paris, Helsinki, Gouda. Contact sing@somevoices.co.uk.
- Denis chose "open chat first": short hello from Denis as Total Vocal community coordinator, floats 3 ideas (listing on dekesharon.com /find-group, a perk for Total Vocal members, sharing content) and asks for a 20-minute call. Gmail draft id `r2990882173519681193`, not sent.
- **Next:** Denis sends. If they reply yes, prep a call brief and add them to the Find a Group page.

## 🆕 2026-10-22: SKOOL 90-DAY PLAN (Hormozi Council run, Denis to review)

- Denis asked for a production schedule that does not babysit Deke and does not depend on Dropbox, plus coaching. Council winner: the Operator. Deke's only asks: 1 WhatsApp voice memo/week + 1 Riverside live/month. Floor = back catalogue + 3 admin-run rituals (Mon question, Wed "Postcard from Deke", Fri spotlight). Metric = members posting/commenting per week, target 25 by day 90. Kill the Postiz Skool cookie plan (ban risk on the owning account). Sell 10 founding "a cappella directors" seats at the first live before building a library.
- Deliverable: `total-vocal-skool/strategy/SKOOL-90-DAY-PLAN.html`, published as Artifact https://claude.ai/artifact/423xexSCvRwUjZbSDcBoKg (republish to this URL).
- **Next (Denis):** send the one-page agreement to Deke by WhatsApp, post the Monday question, then say "build the floor" for the first 2-week back-catalogue batch.
- **Update same day (Denis):** focus is the content machine only. $49 founding seats PARKED. Riverside DROPPED (cost), use VDO.Ninja. Evaluate moving the content hub into Brand OS; use Voicebox with Deke's cloned voice, gated on Deke's written consent + platform AI labels. Handoff for a claude_projects-level session: `total-vocal-skool/strategy/CONTENT-MACHINE-HANDOFF.md`.

## 🆕 2026-10-21: POST IN TOTAL VOCAL SKOOL AS DEKE, VIA POSTIZ (waiting on Deke's login)

- Postiz supports Skool through its Chrome extension, which copies the Skool session cookie (no official API). Postiz warns this may break Skool's terms and risk a ban, and Deke's account owns the group, so keep posting low and human-paced.
- Existing Skool channel `cmro2910e017dn60ype1i9ghx` is DENIS's account (Claude Academy customer). Not Deke.
- `scripts/postiz-publish.mjs` already supports `platform: "skool"` (optional `title`). No code change needed.
- Denis chose: Deke logs into skool.com in Denis's Chrome, then Postiz → Add Channel → Skool.
- **Blocker:** needs Deke's login (Deke present, or his password plus his OK).
- **Next after connect:** `--check` to confirm a "Deke Sharon" skool channel; add `skool` to the allowed scope; make sure the publisher picks Deke's skool channel, not Denis's (2 skool channels will exist); one test post with Denis's approval.

## 🆕 2026-10-18: "ROOM FOR EVERYONE" WITH THE UP WITH PEOPLE FEEL (local only, nothing shared)

Reference: "Room for Everyone (Voices by UWP)", Up With People, https://youtu.be/1oAafUvSUN4 (A major,
band, steady 99.4 BPM, 80 bars). Audio + Demucs stems + analysis in `musicxml-tracks/interp/`.
**Decisions locked (Denis):** Deke's form (48 bars, chart unchanged) with UWP's feel; new 4-bar groove
intro before bar 1 (Bass groove of bar 3, oo/hoo chords in intro bars 3-4); tempo 108 BPM (Deke 118, UWP 99).
- ACE working copy: `musicxml-tracks/job/ace-project/Room For Everyone UWP feel/Room For Everyone UWP feel/Room For Everyone UWP feel.acep`
  (yesterday's project untouched). UWP vocal stem kept there as a muted reference track.
- Method: ACE Vocal-to-MIDI on the Demucs vocal stem -> UWP lead syllables on the band's beat grid
  (+0.5 beat fix: tracker locked to the "ands"; chorus residual median 0 proves it) -> matched per
  section to Deke's melody relay by word + scale degree -> 16th/8th pushes copied (17 lead moves,
  42 harmony notes follow; vocables keep the pulse). Verses: UWP sings a different melody, kept Deke's.
  Dynamics from UWP's vocal loudness per section, melody part +0.15; breaths per part.
- Scripts: `scripts/uwp_feel.py`, `scripts/uwp_dynamics.py` (dry run by default). Plan + report: `interp/uwp-feel-plan.json`.
- Renders: `musicxml-tracks/exports-uwp-feel/` (mix + 13 learning tracks). First render (10:54) died at
  10:59:02 when the PC was restarted from the Start menu (System event 1074), not an ACE crash; project was
  saved 10:53 with all edits. IN FLIGHT: re-render started after the 2:25 PM boot, GPU free.
- **Engine bug 2 (not fixed in engine):** ACE 2.1 reports export "succeeded" before the file is on disk;
  `ace.py render()` checks at once and STOPs on an empty file. Workaround: `scripts/uwp_render.py` waits for
  the file size to settle, then runs the engine's own mix + tracks. Fix the same way in the engine.
- 14:46 render: GPU driver timeout (LiveKernelEvent 117, TDR) then ACE AppHang, with GPU-ClockCap active
  (ran 2:35 PM, result 0) and the GPU at 66 C idle. Retry IN FLIGHT with a 60 C cool-start gate before every
  file (`uwp_render.py cool_gate`). **DONE 14:53:** mix + 13 learning tracks rendered at 58-60 C, all 118.5 s,
  13 distinct files, none silent; Bass-missing starts at 4.1 s (groove intro check). Mix + 4 predominant
  tracks are on the explainer page as MP4 assets. Waiting on Denis's listen (tempo + intro feel).
- MP3s on Google Drive (rclone `gdrive:`, folder "Deke Room For Everyone UWP feel", anyone-with-link):
  mix https://drive.google.com/open?id=1pAvZI8gBmu-RglvAqz0wmu3wqsjMpiZ4 ,
  learning tracks folder https://drive.google.com/open?id=1gl7Xs9ukQIRjtOzGhHuiSJ2c8v6ieT3R .
  Dropbox refused (account over quota: 200 GB used of 9.25 GB). Artifacts refuse .mp3 assets.
  rclone warns its shared Google Drive client_id stops working during 2026: make our own client_id.
- Demucs cannot split a quartet into parts (one "vocals" stem). The pipeline does not need it: one solo lead take + the chart.
- Explainer page (for Denis's ACE learning-tracks video): https://claude.ai/artifact/Vn3yps3c4ZZ6ct5kxJZZDp
  (source `musicxml-tracks/interp/uwp-feel-explainer.html`; republish to the same URL).
- **Engine bug found (not fixed):** `ace.py cmd_match` keys pronunciation overrides by list index, but
  `phoneme list` omits "-" notes, so after `match` overrides land on the wrong notes. Fix: key by noteUuid.
- YouTube download needs WARP paused (bot check on the WARP IP); cookies from Chrome/Edge/Comet fail on Windows.

## 🆕 2026-10-17: "ROOM FOR EVERYONE" SATB SUNG TRACKS (local only, nothing shared)

Deke's World Singing Day 2026 arrangement (`musicxml-tracks/Room For Everyone SATB.mxl`) run
through PDF to Tracks from the MusicXML (no OMR): repeats unrolled 41 -> 48 bars, 118 bpm.
`musicxml-tracks/parts/` = 4 part MusicXML; `musicxml-tracks/exports/` = dry WAV + MP3 per part
plus full mix (light mix). ACE voices: Soprano Ember Rose, Alto Lien, Tenor Drex L, Bass Laolu.
ACE project: `musicxml-tracks/job/ace-project/Room For Everyone/`. Open item for Deke: Bass
bar 30 holds only one beat in his file (see `musicxml-tracks/job/note-check.md`).
Helper scripts: `scripts/musicxml_to_t2t_job.py`, `patch_t2t_part_lyrics.py`, `ace_fix_pronunciation.py`.

## 🆕 2026-10-17: INDIVIDUAL COACHING NOW $250/HR, VIRTUAL ONLY (live, commit `647f215`)

Denis's call: Deke's one-on-one rate goes from $200 to $250/hr, online only.
Changed in 5 files: booking card (`src/app/booking/page.tsx`), new badge on
`/coaching` individual section, site chat bot prompt (`src/app/api/chat/route.ts`),
Harmony and Conductor agent prompts. Group coaching untouched (still in-person or
virtual, $2,000+). Pushed to GitLab + GitHub, Railway deploy `a118d36f` SUCCESS,
verified on dekesharon.com: `/coaching` shows the badge, `/booking` bundle carries
"$250/hr, online", zero `$200/hr` left. Not changed: old strategy docs
(`docs/`, `public/skool/deke-skool-strategy.html`) still cite "$200-500/hr" as history.

## 🆕 2026-10-15: CARD 68, CHINA SORTED, 4 REELS RENDERED, DRY RUN PASS (nothing posted)

Brief 06, run on OMEN. Full report: `card68/deliverables/06-china-sort-renders.md`.
- China folder (24 originals) viewed: main 1 (DJI_0048 Deke selfie), b-roll 12, skip 11. DJI_0061 dropped (identifiable child on the bus), DJI_0060 with it.
- Reel C IN as a gated render (needs_deke true: names Pingtan and the festival, shows 3 groups, cuts his "very young acapella" line). F1 holds Sat Oct 24 unless Deke OKs by Thu Oct 22 12:00 ET.
- Renders in `card68/renders/` (reel-a, reel-b, reel-c, f1), 1080x1920 H.264/AAC 30 fps faststart. A cropped to avoid inset photos, B dropped the truck b-roll, so both are Deke-only.
- A/B sources re-downloaded from Deke's YouTube (old mkv files gone). F1 source is `RESOLVE EDIT KIT/WARMUPS - body clean 4K (C).mov` (the job's DJI_0021 path is stale).
- Dry run: `card68/dryrun/build_and_validate.py` (no network code), 16 payloads + 4 held, 0 errors. Do NOT use `postiz-publish.mjs --dry-run` under a no-API rule: it calls GET /integrations.
- Blocked on: box publishing the renders (public URLs), Denis on YouTube-sourced cuts, Deke on Reel C, then "post it".

## 🆕 2026-09-09 — DAILY CONTENT ROUTINE + AUTOPILOT WAS DEAD FOR A MONTH

Denis asked for a daily routine that (a) looks at what Deke drops in Dropbox and
(b) mines his popular YouTube back catalogue for Shorts, then drafts posts.

**Found first — the existing autopilot has been failing silently since ~2026-08-07.**
`DekeDropboxAutopilot` is registered and "Ready", but every run exits 1. Cause: the
media tier was moved to `D:\deke-media` and **the D: drive is not mounted**. Two bugs
turned that into a silent failure:
1. `writeFileSync(LOCK, ...)` ran BEFORE the try block, so the crash never reached the
   fail-loud email handler.
2. `main()` was called bare with no `.catch()`, so a pre-try throw died as a stack trace
   to nobody.
Also `log()` itself appends to the missing drive, which would re-throw while reporting.

**Fixed (`scripts/dropbox-autopilot.mjs`):** explicit media-drive check first with a
readable message, `mkdirSync` for the footage dir, `log()` append wrapped in try/catch,
and `main().catch()` that emails + exits 1. **Verified:** now prints
"FATAL: Media drive D:/ is not mounted ... nothing is lost" and emails, exit 1.

**Cost of the outage:** Deke dropped a **China folder on 2026-09-02 — 24 videos,
14.5 GB** that has never been pulled, probed, or transcribed. Nothing was lost (it is
all still in Dropbox) but it sat a week unnoticed. ⚠️ **C: has only ~15.9 GB free and the
drop is 14.5 GB** — plugging D: back in is the right fix, not staging onto C:.

**New: `scripts/deke-daily.ps1`** — one daily pass, drafts only, never publishes.
- **Preflight first** (per CLAUDE.md): rclone + `dropbox:` remote, media drive mounted,
  `claude` CLI on PATH, free-space warning under 20 GB. Fails loud with the real reason
  and pulls/cuts nothing. `-DryRun` tests exactly this.
- **Source A:** reuses `dropbox-autopilot.mjs` (owns the ledger; not reimplemented).
- **Source B:** headless `claude -p` → vidIQ MCP for top performers on
  `UCTuZ5LxQIjLK-CJBy0onT_Q`, transcript → exact Short timestamps, drafts Skool post +
  caption, runs stop-slop, plus ONE community discussion prompt (the weekly-ritual seed).
- **A failing does NOT abort B** — the back catalogue is what feeds the community on a
  day Deke drops nothing. Exits 1 if either half failed so Task Scheduler shows red.
- Output: `reports/daily/<date>.md`. Hard rules in the prompt: no publishing, no invented
  quotes/metrics, "a cappella directors" never "choir directors", no em dashes.

**→ DENIS: 2 things to switch it on.**
1. **Plug the D: drive back in.** Until then the Dropbox half cannot run at all.
2. Register the task (Claude is permission-blocked from `schtasks`):
   `schtasks /create /tn "DekeDaily" /tr "pwsh.exe -NoProfile -ExecutionPolicy Bypass -File C:\Users\lafla\claude_projects\deke\scripts\deke-daily.ps1" /sc daily /st 08:20 /f`
   then the battery fix:
   `Set-ScheduledTask -TaskName "DekeDaily" -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries)`

**Skool baseline (from the daily `Deke Skool Pulse` scrape, healthy):** 2026-08-14 =
76 members / 30 posts → 2026-09-08 = **101 members / 52 posts**. Membership grew but
posting is ~0.5 posts per member lifetime, and growth flatlined at 100 from 09-03 to
09-08. Confirms Denis's read: the group is filling up but not talking.

**Still true and still unfixed:** the three fabricated testimonials on `/total-vocal`
(`src/components/total-vocal/tv-testimonials.tsx`). Denis confirmed 2026-09-09 there are
**zero real member quotes**, so these cannot be swapped for real ones — they need to come
down and be replaced with verifiable proof.

## 🆕 2026-09-07 — TOTAL VOCAL IS FREE + BIO IMAGE FIXED (live, commit `0d9359a`)

Denis caught two things shipping live on `/total-vocal`.

**1. The page was advertising a price for a free community.** The join card
rendered the literal placeholder `$XX /month` with the caption "Editable
placeholder — may be free", and the FAQ answer told visitors to "edit this
placeholder to reflect your real plan". **Total Vocal is FREE — no charge, no
card, no subscription.** Denis: "There may be, at some point, some upsell, but
for now, there is no charge." Join card now reads "Free / to join — No card, no
subscription. Just show up and sing." FAQ answers plainly.

**2. The About section image was a slice of the Skool banner.** It used
`deke-portrait.webp`, which is the Skool community thumbnail with "TOTAL VOCAL
/ ALL THINGS A CAPPELLA" text baked in; the 4:5 crop showed a fragment of that
banner. Replaced with a real bio portrait cropped from `biotop.jpg`
(`deke-bio-portrait.webp`), photographer credit (Nina Westervelt) added as a
visible caption since it fell outside the crop.

**Verified live on dekesharon.com:** no `$XX`, no placeholder wording anywhere,
free messaging present, old banner image gone, new portrait serves 200 (94KB),
credit renders. Hero image and all five UTM placements still intact.

**⚠️ STILL OUTSTANDING — FABRICATED TESTIMONIALS ARE LIVE.**
`src/components/total-vocal/tv-testimonials.tsx` carries three invented member
quotes with invented names ("Maya R.", "Jordan T.", "Andre C.") and a
fabricated competition result ("We placed at ICCA semis that spring"). These
are presented as real member testimonials. Flagged to Denis 2026-09-07, NOT
fixed (needs real quotes or removal — Claude cannot invent them). The file
carries a TODO. **This is a credibility risk on a live client page.**

**Also still open:** directors tier not discussed with Deke yet; lead-capture
path for not-ready-to-buy visitors proposed but not built; unreferenced fake
images (`hero.jpeg`, `deke.jpeg`, `hero-performance.webp`, `deke-portrait.webp`)
safe to delete.

## 🆕 2026-09-06 — TOTAL VOCAL WIRED INTO THE SITE (live, commit `663fb85`)

Deke asked whether we could have a Total Vocal Skool page. We already had one:
`/total-vocal` was fully built (hero, promise, what's inside, testimonials, FAQ,
join). **The problem was discoverability, not existence.** It was missing from
the main nav and footer, and the homepage never mentioned it. The only header
and footer references to it were checks that HIDE the chrome once you are
already on the page, so nothing on the site pointed at it.

**Shipped:**
- Total Vocal in the main nav (after Coaching) and in the footer resources
  group. Nav links set to `whitespace-nowrap` with tighter padding: nine items
  at 1440px was wrapping "Total Vocal" and "Find a Group" onto two lines.
- Homepage banner above the services section ("Can't book Deke in person?"),
  following the existing PP2 diary banner pattern.
- Cross-link section on `/coaching` and `/workshops` for the near-miss visitor
  who cannot book Deke in person but is exactly the Total Vocal member.
  Reusable component: `src/components/total-vocal-crosslink.tsx`.
- **Hero image replaced.** The old one was an AI-generated stock group with
  "TOTAL VOCAL" text baked in, cropped badly into a 4:5 portrait slot ("fake
  bandits, super ugly" per Denis). Now a real photo of Deke conducting,
  cropped to 4:5 from `deke_directs.jpg`.
- "Watch the intro" now points at the real intro video Denis supplied
  (`youtube.com/watch?v=99p9_FIOIEo&t=1s`) instead of Skool, clearing the TODO.
- All five Skool CTAs route through `skoolUrl()` (`src/lib/skool-url.ts`) so
  each placement carries a `utm_content` tag: `tv_hero`, `tv_nav`, `tv_join`,
  `tv_final_cta`, `tv_footer`.

**Verified live on dekesharon.com** (curl against production): homepage carries
3 `/total-vocal` links + banner copy, `/total-vocal` serves the new hero image
(200, 44KB) and all five UTM placements, `/coaching` and `/workshops` each
carry the cross-link. Railway auto-deployed from the GitHub push; deployment
moved `4dc118ad` → `33da0ef3`, service Online.

**Note:** pushed to BOTH remotes this time — GitLab `origin` (canonical) and
GitHub `github` (mirror). The `git push github` block noted on 2026-09-03 did
not apply.

**Open / not done:**
- Deke has NOT been consulted about the "a cappella directors" premium tier
  yet. Denis explicitly deferred it ("we haven't talked about directors yet"),
  so no directors language went into the page. Revisit copy when that tier is
  decided.
- Lead-capture path for visitors not ready to buy (offer something free, sell
  the community over email) was proposed but NOT built.
- Old fake images `public/images/total-vocal/hero.jpeg`, `deke.jpeg` and
  `hero-performance.webp` are now unreferenced. Left in place, safe to delete.

## 🆕 2026-09-03 — DEPLOYED TO PRODUCTION (dekesharon.com)

Denis ran `railway up --service deke` (Claude is permission-blocked from both
`railway up` and `git push github`). Deployment `0d1328bc` = SUCCESS 21:23 UTC.

**Verified live on dekesharon.com (browser, logged in as Denis):** board loads,
22 cards, Coming Up rail shows real bookings, and all five card controls render
(Due / Who has it / Add a note / Email this to someone / priority). New API
routes return 401 not 404, i.e. deployed and guarded.

**⚠️ FOUND IN PRODUCTION + FIXED (commit `53fae2d`):** React error #418, a
hydration mismatch the earlier locale fix did not cover. `isOverdue` and
`daysUntil` built "today" with `setHours(0,0,0,0)` = midnight in the MACHINE's
zone, so a UTC Railway container and a Toronto browser disagreed about the day
and the "12 days" badge differed between server and client. Both now derive a
calendar day number from the pinned zone via `Intl.DateTimeFormat`. Verified
zero hydration errors against a production build from browsers in UTC and
Australia/Sydney; countdowns still match (12/13 days, and a 00:30 UTC event
correctly reads as the previous Toronto day — relevant since several Ontario
tour dates are stored at 23:30/00:00 UTC).
Header copy also corrected: it still invited texting/emailing work in.

**→ NEEDS ONE MORE DEPLOY** for `53fae2d` to reach the live site.
**→ GitHub mirror still owed:** `git push github main` (blocked for Claude).

## 🆕 2026-09-03 (later) — CARDS: DUE DATES, NOTES, EMAIL HANDOFF

Denis's asks: due dates, writable notes, and "send the task to someone by email
/ label who's responsible". All three shipped. Commit `dadd4a4`.

- **Due date + priority editable inline** on the expanded card.
- **Owner is now FREE TEXT**, not a Denis/Deke enum — real work waits on venue
  contacts, guests, organisers. Names already on the board become datalist
  suggestions. Validation centralised in NEW `src/lib/activity-fields.ts`
  (`canonicalizeOwner` folds "denis" → "Denis", caps at 60 chars, strips
  newlines) and consumed by both activity routes + the triage agent's constants.
- **Notes writable:** NEW `POST/GET /api/activities/[id]/notes`. Full timeline
  shown newest-first; agent intake notes and hand-typed notes are one history.
- **Email handoff:** NEW `POST /api/activities/[id]/email` via Resend (from
  `deke@dekesharon.com`, replyTo = logged-in user). Refuses without
  `confirm: true`, validates the address, fails loudly (503) if Resend is
  unconfigured rather than silently no-op'ing, and writes the send (or the
  failure) to the card timeline.
- **BUG FIXED (pre-existing):** hydration mismatch — the board used
  `toLocaleDateString(undefined, …)`, which resolves to the SERVER locale in SSR
  and the BROWSER locale on hydration, so React discarded and re-rendered the
  whole tree ("1 Issue" badge). Dates now pinned to `en-CA` /
  `America/Toronto`. Console is clean.
- **Layout fixes found only by screenshot:** date input was clipped to "2026-1"
  in the narrow column (2-up grid → stacked); note Save button overflowed the
  card (`min-w-0` + `shrink-0`).

**Verified (run, not claimed):** due date + owner "Tawnya" (outside the old enum)
persisted; note created with correct author; empty note → 400; email without
confirm → refused; bad address → refused; REAL send succeeded (Resend id
`9a8bf11d…`) and logged to the timeline; unicode round-trip exact for
`— Renée Šuto 你好` (the earlier mangling was the test shell, not the app);
Playwright confirmed all 5 controls render and Send stays disabled until an
address is typed; tsc clean; test rows deleted (Activity back to its real set).

## 🆕 2026-09-03 — COMMAND CENTER: MESSAGING INTAKE SUSPENDED, CHAT INTAKE LIVE

Denis's call: "suspend the input through WhatsApp and simply have chat input
possible on the backend." Done, without deleting any messaging plumbing.

**What changed:**
- `src/lib/triage/intake.ts` — `isAllowedSender()` returns false unless
  `COMMAND_INTAKE_ENABLED === 'true'`. ONE gate for every inbound channel, so
  re-enabling is a single env var. Fails closed.
- `src/app/api/activities/route.ts` — POST accepts `smart: true`, which runs the
  typed sentence through `classifyMessage()` (the same agent the webhook used)
  and stores sorted title/kind/owner/priority/dueAt plus an `intake` note with the
  raw wording. Falls back to raw text if the model is down — a typed card is never
  lost. Explicit-field callers (edit form) unaffected.
- `command-client.tsx` — composer sends `smart: true`; WhatsApp promise in the hint
  replaced with "Type it the way you would say it."
- `triage-message.ts` — owner rule tightened. It assigned "send the Kingston
  contract" to Deke; gig admin/logistics now route to Denis. Re-tested, correct.
- `.env.example` + `COMMAND-CENTER-SETUP.{md,html}` — documented; the guide's two
  WhatsApp steps became a "Turning messaging back on" section.

**Verified live (run, not claimed):** triage on 3 typed sentences correct
("before Friday" → 2026-09-04; refused to invent a date for "the afternoon before
the River Run show"); full create path against deke-production, test card deleted
after; gate rejects whatsapp:/phone/email with flag unset; unsigned Twilio POST →
403 with 0 InboundMessage rows; unauthenticated POST → 401; tsc clean on changed
files; prisma validate passes.

**Board state:** 23 activities (TODAY 12, WAITING 10, DOING 1), 24 notes.

**Still open:** skill runner is optional, needs the one-time `schtasks` step for
the "Do it for me" buttons to execute.

## 🆕 2026-09-02 — COMMAND CENTER BUILT (Jarvis activity management)

**What Denis asked for:** a management system for Deke's time and activities where he
can send a WhatsApp / text / email and an agent turns it into work, with a master
dashboard simple enough for a non-technical client, driven by a visual Kanban whose
cards fire the existing skills.

**Built and verified this session (all inside the `deke` Next.js app):**

- **Schema** (`prisma/schema.prisma`, pushed to Supabase `jlxstrcjhjsoybacowiy`) — 4 new
  models, additive only, Strings-not-enums per house style:
  `Activity` (the card: lane / kind / owner / priority / dueAt / source + soft links to
  Booking, Inquiry, Lead), `ActivityNote` (append-only timeline), `InboundMessage`
  (raw intake, `externalId` unique = webhook-retry idempotency), `SkillJob` (the queue).
- **Board** `/dashboard/command` — `page.tsx` (server) + `command-client.tsx`.
  Five lanes in plain language (New / Today / In progress / Waiting / Done), native
  HTML5 drag-and-drop lifted from the Skool board, optimistic moves that revert loudly
  on failure, per-card "Do it for me" action buttons, and a **Coming Up rail that reads
  the real Booking rows** so the board can never drift from the calendar.
  Added to the sidebar as COMMAND with an unread-INBOX badge.
- **Intake:**
  - `api/webhooks/twilio/route.ts` EXTENDED — same route now serves **WhatsApp and SMS**
    (Twilio prefixes WhatsApp addresses with `whatsapp:`). **Signature verification
    implemented** (was a TODO); allow-listed senders create cards and get a reply,
    everyone else keeps the old campaign-reply behaviour untouched.
  - `api/webhooks/inbound-email/route.ts` NEW — shared-secret POST.
  - `src/lib/triage/triage-message.ts` — Haiku turns free text into
    {title, kind, owner, dueAt, priority}. **Never swallows a message:** any failure
    still creates a raw INBOX card and records why.
  - `src/lib/triage/intake.ts` — persist-first-interpret-second, fail-closed allow-list.
- **Actions:** `src/lib/skills/catalog.ts` (6 skills, plain-language labels, `danger` flag),
  `api/activities` + `[id]`, `api/jobs`, `api/jobs/claim`, `api/jobs/[id]/complete`.
  Claim/complete are guarded by `Bearer ${CRON_SECRET}`, same as the existing cron routes.
  **postiz-publish requires an explicit confirm** or the API refuses it (409).
- **Runner** `scripts/skill-runner.ps1` — Railway cannot reach the laptop, so the laptop
  **pulls**: poll claim → headless `claude -p` → report DONE/FAILED + log tail.
  Modelled on `postiz/run-social-ops.ps1`. Stale CLAIMED/RUNNING jobs older than 1h are
  auto-requeued so a dead runner cannot strand work.
- **Seed** `scripts/seed-command-center.ts` — idempotent, **23 real cards** loaded from the
  existing backlog (Tom + Alan uploads, October tour prep, Ottawa venue/outreach/songs,
  AcaTex, newsletter, directors tier, X re-auth, growth-brief fix, and the 3 open
  questions for Deke). Re-running updates instead of duplicating and never yanks a card
  out of a lane a human moved it to.
- **Also fixed along the way:** `src/lib/anthropic.ts` — the shared client that was missing
  (two files each instantiated their own and hardcoded a model id, which is how a retired
  model survived in two places).

**→ DENIS: 3 things to switch it on.**
1. Put Deke's phone number in `COMMAND_INTAKE_SENDERS` in `.env` (comma-separated;
   matched on the last 10 digits). **Empty = intake rejects everyone, by design.**
   I do not have his number, so WhatsApp intake is built but dormant.
2. Join the Twilio WhatsApp sandbox and point its inbound webhook at
   `https://<app>/api/webhooks/twilio`. Set `TWILIO_WEBHOOK_URL` if behind a proxy.
3. Register the runner (Claude is permission-blocked from `schtasks`) — command is in the
   header of `scripts/skill-runner.ps1`, **including the battery/sleep
   `Set-ScheduledTask` fix** that silently skipped 5 of 9 runs on the other tasks.

**Note before deploying:** local `deke/` was 42 commits behind GitLab per DEPLOYMENTS.md.
`git pull` before pushing. Nothing was committed or deployed this session.

## 🆕 2026-08-28 — SOCIAL AUDIT + SKOOL ABOUT-PAGE REBUILD KIT (Denis approved "ok")

**Audit findings (Denis asked "what's going on on the social front?"):**
- YouTube refactor lane NEVER started: 4 recuts built in July (rehearsal, competition, arranging, electric guitar),
  0 uploaded, 0 scheduled. `Downloads\deke-pipeline-test\` packages are gone; electric-guitar-branded.mp4 (213 MB)
  + its short survive in `deke-video-pipeline\deke-brand\out\`; other 3 re-renderable from `deke-video-pipeline\jobs\`.
- Deke socials dark since Aug 17 (last video: Patti 8/13, beatboxer 8/16-17). Queue since 8/21 = 15 text-only
  social-ops DRAFTs (FB 6, LinkedIn 5, Threads 4), unapproved. Deke X channel is DISABLED in Postiz (3 errors 8/10-13).
- YouTube IS connected in Postiz ("Deke Sharon" cms1yf65v0fykrv0y63g13rht). Postiz caps video at 30fps; our long
  renders are 60fps → re-encode needed before scheduling.
- Skool: 76→79 in 14 days (local `growth/data/skool.jsonl`), 36 posts, 2 admins. Cloud "Deke Growth Daily" brief
  has been BLIND 14 days (skool.com blocked in sandbox; reports "76 baseline" daily). Link leaks: YouTube channel
  links only dekesharon.com; dekesharon.com has no Skool link; IG bio unverified.
- Gap analysis for a hands-off refactor system given to Denis: picker → headless `claude -p` runner (local GPU,
  Task Scheduler) → shorts → manifest generator (30fps, title, tags) → Postiz drafts as the approval gate → watchdog.
  Recommended order: (1) manifest generator + YouTube-via-Postiz proven on Electric Guitar, (2) picker/runner,
  (3) graduate drafts → auto-schedule after 3 clean runs. **Awaiting Denis's go on phase 1.**

**SHIPPED: About-page rebuild kit** `total-vocal-skool/about-page-2026-08-28/` (Denis said "ok" to item 1 of the growth fix):
- `REVIEW.html` (browser review page, copy buttons) + `ABOUT-PAGE-KIT.md` (same, paste-ready)
- `about-video-door-75s.mp4` + `.srt`: 76s cut of the 3:00 About video (face frame 1, 6 segments at whisper
  boundaries, alternating punch-ins, gold captions, Maliboom bed under the close, Total Vocal JOIN splash, −15.9 LUFS).
  Builder: `work/build_about_door.py` (ffmpeg needs `setsar=1` after crop/scale or concat fails; ASS path relative + cwd).
- `gallery/03..07` 1920×1080 tiles/photos (143 tile, warm-ups tile, Rebel Wilson, Deke directing, Screen Tales);
  slots 8-9 (classroom + community screenshots) need Denis inside Skool. Tile renderer: `work/render_tile.py` + `tile.html`.
- Copy: description (3 surgical CRO edits applied, no $/tier language), 3 benefit lines, display names, membership
  question, pinned welcome post, same-day link-leak checklist.
- **Fact checks:** 143 arrangements verified (Deke's transcript). "40 warm-ups" NOT verified (Hal Leonard: "over 39
  creative exercises"; Deke: "a whole bunch") → kit prints no number, ALT-04 "40" tile ready if Deke confirms.
  J.D. Frizzell spelling verified. "Father of contemporary a cappella" / Entertainment Weekly verified on dekesharon.com.
- **POSTED 2026-08-28 (Denis: "post it"):** both welcome videos scheduled to YouTube via Postiz as UNLISTED
  (manifest `about-page-2026-08-28/publish-manifest-youtube-unlisted.json`): door 75s → post cmtd96z8d09boo10y3zewmbcj
  (20:30 UTC), full 3:00 Welcome.mp4 → cmtd98vhs09c9o10yjxmp71fu (20:35 UTC). Fetch YouTube URLs after they fire →
  paste into Skool gallery slots 1-2. Caveat: unverified whether Postiz honors `settings.type=unlisted`.
- **LEAK FOUND:** IG bio → linktr.ee/dekesharon has NO Skool link (9 links, none to skool.com/deke). Deke must add it.
  dekesharon.com is not our site; YouTube channel links + pinned comment need Deke's logins. 0 of 4 fixes doable here.
- **CANCELLED 2026-08-28 (later):** Denis had already uploaded the welcome video + linked it in Skool himself, so the
  two Postiz unlisted YouTube posts were DELETED (200) before firing; manifest marked cancelled; watcher stopped.
- **✅ ELECTRIC GUITAR SKOOL-BUMP PACKAGE BUILT** `total-vocal-skool/refactors-2026-08/electric-guitar/`:
  `electric-guitar-refactor-SKOOL-BUMP-16x9.mp4` (4:14, Too Many Notes outro → Total Vocal JOIN card, −13.9 LUFS)
  + `electric-guitar-short-SKOOL-BUMP-9x16.mp4` (35.7s, blur-fill JOIN card, −16 LUFS). Manifest
  `publish-manifest-electric-guitar.json` = 5 posts Sat Aug 29 (YT long 14:00 UTC public, IG+FB 15:00, YT Short 16:00,
  TikTok 18:00), chapters verified against final-timed captions.srt, **POSTED 8/28 (Denis: "post it"): 5/5 scheduled** — YT long cmtda2c0h09htrw0y7f2hejf9 (first try failed 400:
  Postiz wants YouTube `tags` as objects, not strings → publisher passes item.tags raw; dropped tags, resent OK),
  IG cmtd9zc8j09gwrw0ywnlmbx3h, FB cmtd9zca609gxrw0y14hcx3dn, YT Short cmtd9ze0e09ipo10ytuyaf2vy, TikTok cmtd9zfrl09gzrw0y2c1lzufg.
  TODO publisher: map youtube tags to Postiz's object shape.
  Next refactors (re-render from `deke-video-pipeline/jobs/`): rehearsal-v2, competition, arranging.
- **INTERVIEWS NOT ON CHANNEL (corrected 8/29): Tom Kerley + Alan.** Channel check: "Can You Make a Living in Music?"
  (Aug 4, ygvw_tXEtvY) IS the Annabelle interview (I had mislabeled it as Tom on 8/28). Upload page rebuilt for Tom + Alan:
  `total-vocal-skool/UPLOAD-NOW-TOM-ALAN.html`. Duplicate Annabelle copy deleted; her branded master stays at
  `deke-brand/out/annabelle-branded-v2.mp4` (+ shifted SRT left in 05-deliverables/video).
- **YouTube-via-Postiz PROVEN 8/29:** Electric Guitar long-form went live on schedule ("How to Sing Like an Electric Guitar
  (Violin, Theremin and Kazoo Too)", public). Denis's own welcome upload uses the 75s door cut ("welcome to Total Vocal Skool community").
- **→ DENIS:** open REVIEW.html, paste into Skool (~20 min), upload the 2 videos unlisted to YouTube for the gallery,
  take the 2 screenshots, do the 4 link fixes. Then say "build phase 1" for the refactor → Postiz → YouTube path.

## 🆕 2026-08-12 — PATTI PACK IS LIVE IN POSTIZ (6/6 scheduled, Thu Aug 13)

- **Denis approved v4 → promoted to `patti-labelle-sing-it-again-reel-FINAL-vertical.mp4`**
  (113s, −17.0 LUFS) and **published to Postiz: 6/6 scheduled, 0 errors** (dry-run gate passed
  first). Post IDs written back into
  `total-vocal-skool/patti-2026-08-11/deliverables/publish-manifest-patti.json` (double-post
  guard armed). Schedule (UTC): LinkedIn 13:00, IG+FB 14:00, Threads 16:00, X 17:00,
  TikTok 18:00 — all Thu Aug 13, deliberately clear of the Wed AMA day-of wave and the
  Aug 16–17 beatboxer pack. **TikTok caveat:** if Monday's failed TikTok publish was an
  integration/auth problem, this item hits the same wall Thu 2 PM ET — check Postiz dashboard;
  the Mon+Thu watchdog digest lands Thu morning as backup.
- ⚠️ Copyright note (accepted risk, Denis's call): reel contains ~35s of Patti LaBelle's live
  performance + the Maliboom bed; platforms may Content-ID-match the concert audio.

## 🆕 2026-08-11 — AMA EVE CATCH-UP + PATTI LABELLE REEL DRAFTED

- **AMA (Wed 8/12, 5 PM PT / 8 PM ET, open-to-all Skool webcast):** Wave 1 announce posts
  (IG/FB/LinkedIn/Threads/X) published Mon 8/10 via Postiz — IG announce at 37 likes by 8/11 AM.
  Wave 2 day-of posts are scheduled server-side (IG+FB 10 AM ET, Threads noon, X 6 PM ET).
  Pack: `total-vocal-skool/ama-2026-08-12/` (COPY-MASTER.md + publish-manifest-ama.json, 9 posts).
  **Still manual/unverified:** Skool calendar event + pinned community post + day-of IG Story
  (`work/ama-card-916.png`); **giveaway line still HELD** — Deke never confirmed book vs coaching.
- **⚠️ TIKTOK PUBLISH LIKELY FAILED:** CROappella reel was scheduled Mon 8/10 2 PM ET but the
  8/11 8:07 AM channel scrape still shows only the 2 July posts on TikTok. Check Postiz
  dashboard / re-auth before the Aug 16 beatboxer TikTok item hits the same wall.
- **CROappella drip otherwise healthy:** IG Zadar reel live 8/10, 1,530 views / 38 likes;
  IG followers 13,764→13,768 overnight. Beatboxer pack (5 posts, Aug 16–17) confirmed
  scheduled in Postiz with post IDs.
- **Tom + Alan interviews STILL NOT UPLOADED** (kit: `total-vocal-skool/UPLOAD-INTERVIEWS-TOM-ALAN.md`;
  no URLs pasted back, channel scrape shows nothing new since 8/4). Step-by-step walkthrough
  given to Denis 8/11. On URLs → fill Skool post placeholders.
- **🎤 NEW: Patti LaBelle reel** — Denis dropped `total-vocal-skool/pattisinging.mp4` (95s phone
  footage, Patti performing, Stern Grove Festival SF, ends on IG QR code) +
  `singitpatti.mp4` (62s Deke selfie story). **Name VERIFIED from Deke's own audio:
  Patti LaBelle** ("Paddy Devel" was dictation garble; Deke says 82 y/o, third row, high C).
  **DRAFT BUILT + QC'd:** `total-vocal-skool/patti-2026-08-11/deliverables/
  patti-labelle-sing-it-again-reel-DRAFT-vertical.mp4` — 89.5s, 1080×1920 @30fps, −17.5 LUFS,
  structure per Denis: Deke intro (0:01–0:20) → Patti belt (perf 12–21s) → Deke takeaway ending
  "Sing it again, Patti" → Patti finale (perf 53.5–74s, climax + arms-out finish, QR trimmed).
  Boundary frames QC'd clean. Transcripts: `patti-2026-08-11/transcripts/`.
  **AWAITING DENIS:** cut approval → then burned gold captions pass (caption fixes needed:
  whisper heard "Dick here"→Deke, "Tony Begum"→Tony Bennett, "Patty"→Patti) + copy/post plan
  (could slot into the TikTok/IG lanes this week — timely, feel-good, name recognition).
- **v2 WITH STING BUILT then SUPERSEDED:** sting.m4a was the wrong track. **🔍 AUDIT FINDING
  (8/11): every pipeline-shipped video's splash bookends are SILENT** (Tom, Alan, both
  branded-v2s, all splash clips, review-kit cards) — sting.m4a designed in but never mixed.
  **✅ REAL TRACK FOUND via Resolve project DBs: `HJ_Maliboom_BED1.mp3`** (50.7s bed, −7.4
  LUFS hot, at `claude-academy/.../pipeline/Projects/deke/`) — placed at beginning AND end of
  both "Deke - Annabelle Ye FINISH" and "Deke - NE Barbershop FINISH" Resolve timelines.
  Memory saved: `brand-audio-maliboom`.
- **✅ v3 FULL BUILD SHIPPED 8/11 (Denis's asks: longer Patti segments + b-roll + branded
  captions + right music):** `...deliverables/patti-labelle-sing-it-again-reel-DRAFT-v3-full.mp4`
  — 103.9s, −16.9 LUFS / −1.4 dBTP. Structure: Deke intro 0–19.8 (Maliboom bed ducked under,
  fades out into Patti) → Patti belt 19.8–34.8 (perf src 9–24, +5.5s longer, gold italic tag
  "PATTI LABELLE · STERN GROVE FESTIVAL") → Deke takeaway 34.8–74.3 with 2 b-roll stills
  (deke_directs.jpg at "get proper training", deke_carn.png Carnegie at "skills and
  technique"; blur-fill 9:16) → Patti finale 74.3–103.9 (perf src 48–77.5, +9s longer, bed
  rises over applause, ends flush). Burned gold ASS captions (#FFB703) with name fixes baked
  (Deke/Patti/Tony Bennett). ⚠️ NOTE for Denis: deke_carn.png has a Gemini AI watermark
  (bottom-right sparkle) — swap if unwanted.
- **✅ v4 SHIPPED 8/11 (Denis's v3 notes):** `...DRAFT-v4-full.mp4` — 113.0s, −17.0 LUFS.
  Changes: middle Patti belt +5s (perf src 9–29, same in-point, cuts back to Deke 5s later);
  outro music now the SAME opening section of the Maliboom bed as the intro (0–11s, fade-in
  over applause, fade-out at very end); Total Vocal "JOIN THE COMMUNITY / skool.com/deke"
  splash appended (splash-outro.mp4 16:9 → blur-fill 9:16, 4.1s). Captions re-timed +5s for
  seg C; QC frames verified (belt runs to cut, caption sync, splash clean).
  **AWAITING: Denis approval → copy/post plan.**

## 🆕 2026-08-07 LATE — VIRAL AUTHORITY MASTER PLAN DRAFTED

- **`DEKE-VIRAL-AUTHORITY-PLAN.md`** (project root) — full research-backed strategy to make
  Deke THE viral a cappella authority: 3 research passes (viral mechanics + case studies,
  vidIQ niche data, asset/audience audit), positioning, 4 named shows, phased roadmap with
  KPI gates. Status: proposed, awaiting Denis + Deke sign-off. Phase 0 = the existing
  blockers (YouTube uploads, beatboxer command, newsletter launch, FB into channel-pulse,
  approval SLA, Deke capture homework).

## 🆕 2026-08-07 NIGHT — SKOOL DIRECTORS TIER LOCKED + RIVERSIDE PRODUCER PLAYBOOK

From Denis's 8/7 evening WhatsApp chat with Deke (full sort + playbook:
**`DEKE-RIVERSIDE-PRODUCER-PLAYBOOK.md`** at the deke project root):

- **DECISION LOCKED (Deke): Skool premium ($49/mo) launches with ONE group — "a cappella
  directors." Never write "choir directors" in any copy** (his explicit correction). Monthly
  live event + directors-only content library. Expand to vocal percussion / part-specific
  groups only after this one is dialed.
- **Wednesday event = open to ALL (NOT directors-only).** Denis builds it (bells + whistles),
  records a Loom for Deke, and runs a **live test before Wednesday**. Prize-draw bait floated:
  signed book mailed / free 30-min coaching (Deke to confirm).
- **Riverside.fm: Denis owns the workspace and is producer for BOTH shows** — Skool interviews
  (Alan follow-up "Starting a Group From Scratch" in a few weeks is producer session #1) and
  the **CounterPoint podcast** (Deke's show; Denis = session production + post only,
  distribution stays with Deke). Playbook covers studios, producer role, per-track WAV
  standards, session checklists, and handoff into `D:\deke-media\incoming\` → normal pipeline.
  ⚠️ Known gotcha: media board is **host-only on non-Business plans** — dry run decides
  whether Deke self-triggers clips or Denis joins as a muted second host.
- **Deke's capture homework:** Episode Ideas Dropbox folder (texting word fragments for now);
  Osmo context intros for the Tom + Alan interviews; 5–10 min giddy Osmo promo ramble
  (Skool invite reel raw); walking-musings habit for shorts.
- **Episode bank:** "The Anxiety of Coming Back From Summer Break" (directors; Deke committed,
  "very timely" — Denis's own first rehearsal Mon 8/10 is the case study).
- **China/Korea trip (upcoming): NO lives from China** (firewall/VPN); phone service yes but
  Pocket-camera files exceed cellular data — uploads land whenever; autopilot catches them.
  ⚠️ He dictated **"pink town" festival** at trip's end — name UNVERIFIED, ask Deke, do not print.

## 🆕 2026-08-07 EVENING — INTERVIEWS BRANDED + PUBLISH-READY, BEATBOXER QUEUED

**Denis approved all three cuts + relayed Deke's OK to post (incl. beatboxer faces).**

- **Both interviews are FINAL, branded, publish-ready** (streamlined treatment: interview
  splash bookends + burned gold #FFB703 captions + −17 LUFS loudnorm — NOT the full Remotion
  chapter-card build; offer that later if wanted):
  - `Projects/deke/2026-08-07-tom-music-career-interview/05-deliverables/video/
    tom-kerley-music-career-BRANDED.mp4` — 28:57, **opens on 10s cold-open bite** ("if you can
    do anything other than music… welcome to the club"), + FINAL.srt (810 cues, intro-offset)
  - `.../2026-08-07-alan-group-startup-interview/05-deliverables/video/
    alan-group-startup-BRANDED.mp4` — 54:20, natural cold open, + FINAL.srt (1,549 cues)
  - Durations verified exact; QC frames verified (splash/captions/outro).
- **→ DENIS: 2 jobs.**
  1. **Upload both to YouTube** — paste-ready kit: `total-vocal-skool/UPLOAD-INTERVIEWS-TOM-ALAN.md`
     (titles, descriptions with mapped chapters, tags, SRT paths, Skool post texts,
     skool.com/deke link filled from the outro card). Paste URLs back → Skool posts go out.
  2. **Run the beatboxer Postiz command** (Claude is permission-blocked from live publishing):
     `cd c:\Users\lafla\claude_projects\deke; $env:POSTIZ_ALLOWED_ACCOUNTS='deke'; node scripts/postiz-publish.mjs --manifest "total-vocal-skool/croappella-2026/deliverables/publish-manifest-beatboxer.json"`
     Manifest = 5 posts (IG+FB Aug 16 10AM ET, TikTok Aug 16 2PM, LinkedIn+Threads Aug 17),
     **dry-run PASSED 8/7 (0 errors)**, extends the Aug 10–15 pack. Double-post guard armed.
- Guest names: **Tom Kerley** in titles (per Denis). **Alan = first name only everywhere.**

## 🆕 2026-08-07 PM (later) — EDITS DONE, AUTOPILOT LIVE, BEATBOXER FOUND, ⚠️ DISK FULL

- **✅ RESOLVED 8/7 evening — external drive D: ("Exports", 931 GB exFAT) is now the media
  tier.** Staging migrated: `deke/footage/` → **`D:\deke-media\`** (incoming / masters /
  archive; ledger, autopilot log/snapshot all there). Configs repointed (`dropbox-watch.json`
  staging, ledger local paths ×19), autopilot test-passed against D:, C: copy deleted after
  76/76 file verification → **C: back to 30 GB free**. 4K masters for the beatboxer build live
  at `D:\deke-media\masters\croappella-2026\`. `D:\project-archives\` is ready if Denis wants
  open-higgsfield (133 GB) / cabayodelmar (75 GB) off C:. Decision: keep working local-first;
  Dropbox stays inbound-handoff only (no working out of Dropbox — sync churn + quota).
  **Beatboxer reel re-rendered from 4K masters and shipped:**
  `croappella-beatboxer-reel-vertical.mp4` (58s, −17.0 LUFS, QC'd; still gated on Deke's OK —
  performer looks like a minor).
- *(superseded)* **⚠️ DISK WAS 100% FULL (~1 GB free of 1.9 TB).** Killed the 4K master pull mid-download.
  `claude_projects` holds 467 GB (open-higgsfield 133, davinci 76, cabayodelmar 75, deke 47,
  claude-academy 28, _archive 20, deke-video-pipeline 18); the other ~1.4 TB is outside
  claude_projects (models/apps/system). **→ DENIS: free space** — options: archive
  open-higgsfield/cabayodelmar to external drive; deke staging has 26.8 GB of re-downloadable
  Dropbox raws (NEBarbershop 9.6 GB raw is the big one — its derivative already shipped).
  Claude deleted nothing without asking (only its own temp proxies, ~1 GB).
- **Both interview edits + captions DONE and frame-verified** (see below for projects):
  Tom 29:18→28:39 (17 clips, tail hallucination + dead air out, ends on "Go get 'em");
  Alan 54:50→54:13 (12 clips, Zoom-timeout seam + aborted-then-retold Europe story cut).
  Word-timed SRTs (804/1548 cues) + XML/EDL/CSV care packages in each project's `03-edit/`.
  **Guest names: Tom KERLEY (per Denis 8/7). Alan's surname still unverified** — nothing printed.
- **AUTOPILOT IS LIVE** — `DekeDropboxAutopilot` scheduled task registered + test-fired OK
  (every 6h from 07:23): detect→pull→probe→transcribe→Resend digest. Ledger baselined (102
  pre-existing remote videos can't flood-pull). Ops: `scripts/AUTOPILOT-SETUP.md`.
- **🥁 BEATBOXER FOUND IN OUR OWN FOOTAGE: DJI_0047 = 194s solo beatbox set** (wide, ancient
  chapel, pink wash) + dome ceiling tilt-ups in 0045/0040. **58s DRAFT reel built:**
  `total-vocal-skool/croappella-2026/deliverables/reels/croappella-beatboxer-reel-DRAFT-vertical.mp4`
  (−17.1 LUFS, Deke's verbatim marble-dust quote as gold text). DRAFT = 720p proxy upscale
  (disk full); re-render from 4K masters after space is freed. ⚠️ beatboxer looks like a MINOR —
  Deke's explicit OK required. Tawnya's close-ups STILL not in Dropbox (no new MOVs).

## 🆕 2026-08-07 PM — TOM + ALAN INTERVIEWS IN PIPELINE, AUTOPILOT BUILT

- **Two new Zoom interviews pulled from Dropbox and in the pipeline** (edit + transcription +
  captions per Denis's ask):
  - `Projects/deke/2026-08-07-tom-music-career-interview` — "Tom meeting - career in music right
    out of college", 29m18s 720p, −18.6 LUFS (no repair needed).
  - `Projects/deke/2026-08-07-alan-group-startup-interview` — "Alan zoom - prepping to start a
    group", TWO Zoom segments (37m47 + 17m03) losslessly concatenated → 54m50s exact. Raws stay
    staged in `footage/incoming/`.
  - ⚠️ **NAME GATE: neither guest's surname is verified.** Denis said "Alan Weissman" but Dropbox
    says only "Alan"; Tom has no surname anywhere. Do NOT print surnames in titles/captions/lower
    thirds until Deke confirms (Becki Hine rule).
  - WhisperX (small/CPU) running on both 8/7 PM; then perfect-cuts edit + SRT. Strategy/copy
    stages follow the normal gates.
- **Dropbox AUTOPILOT built + tested:** `scripts/dropbox-autopilot.mjs` — every-6h scheduled
  run: detect (videos AND stills) → pull → probe → WhisperX transcribe main candidates into
  `<file>.whisperx/` sidecars → Resend digest email to Denis with next-step phrases. Never
  edits/posts (gates unchanged). Ledger baselined with the 102 pre-existing remote videos so
  it can't flood-pull. **→ DENIS: one `schtasks` command to arm it — see
  `scripts/AUTOPILOT-SETUP.md`** (Claude is permission-blocked from registering scheduled tasks).
- **Croatia folder re-checked 8/7:** 220 files now (was 205 at triage). The 15 new = 13 DJI
  MP4s + 2 LRFs, **zero new iPhone MOVs → Tawnya's beatboxer close-ups STILL not landed**
  (marble-dust reel stays blocked). The 13 unseen DJI clips are untriaged — possible third-reel
  material for CADENCE batch 2.

## 🆕 2026-08-07 — CADENCE SYSTEM + WATCHDOG ROUTINE

- **✅ CROappella pack IS LIVE IN POSTIZ (Denis ran the publish 8/7): 10/10 scheduled, 0 failed,
  Aug 10–15.** All post IDs written back into the manifest (double-post guard armed). Faces on
  the improv reel OK'd by Denis. First post: Mon Aug 10, 10:00 AM ET (IG+FB), TikTok 2 PM.
  Note for batch 2: X and YouTube are connected in Postiz but this pack had no items for them —
  add both lanes per CADENCE-PLAN.
- **Cloud watchdog routine LIVE:** `total-vocal-queue-watchdog` (trig_019gnKtXZeifQA1iN1KPNBCv),
  Mon+Thu 12:07 UTC (8:07 AM ET). Checks Postiz runway + ledger, emails Denis a digest
  (Resend if RESEND_API_KEY env set in the claude.ai environment, else Gmail draft + Calendar
  ping). Manage at https://claude.ai/code/routines — **add POSTIZ_API_KEY (+ optional
  RESEND_API_KEY) to the Default cloud environment** or it reports ledger-only.
- **Cadence locked from real data:** `total-vocal-skool/strategy/CADENCE-PLAN.md` — production
  floor = **3 unique reels + 2 text posts/week**, fanned out to ~17–20 scheduled posts across
  6 platforms (TikTok 5/wk, IG 4–5, FB 3–4, YT 2–3 Shorts + biweekly long-form, LinkedIn 2,
  Threads 3). Evidence: Zagreb-live week grew IG +5–11/day vs +0–2 dark; TikTok has only ever
  had our 2 posts (15→47 followers). Batch-build every 2 weeks → one review → Postiz drips.

## 🆕 CROappella IV (Zadar) DROP — PROCESSED 2026-07-28

Deke dropped **205 files / ~15 GB** into Dropbox (`Lakes (Plitvice), Rastoke, & Zadar`).
Triage + build complete. **Nothing published — waiting on Denis.**

**What it actually is (not an interview):** Deke on **faculty at CROappella IV**, Zadar,
**July 24–26 2026** — teaching a packed masterclass ("singing instruments"), plus a concert
in a stone venue, a ferry to Ugljan, and a club night. Verified against croappella.com's own
data layer: host **A.K.A. Crescendo**, director **Matea Biloglav**, coordinator **Jakov Šuto**,
sub-event **Adriatic Beatbox Battle**. Deke was **faculty/mentor, NOT a judge**.

**Built** (`total-vocal-skool/croappella-2026/`) — **TWO reels**:
- `deliverables/reels/croappella-deke-reel-vertical.mp4` — **54.3s, −17.3 LUFS** — *singing
  instruments* (voice-as-flute, hands as a second mouth). Built on large-v3-verified quotes.
- `deliverables/reels/croappella-improv-reel-vertical.mp4` — **49.8s, −16.6 LUFS** — *the
  improvisation class*, built to Deke's own 7/28 brief: circles of 4–8, nobody in charge,
  "music was never about perfection, it was about connection… time to put the play back in our
  singing." Source = Tony's phone footage (IMG_3045–3058).
  Both 1080×1920 H.264/AAC, burned gold captions + clean versions + .srt.
- `copy/croappella-copy-master.md` — 8 sections covering BOTH reels + quote bank
- `resolve-kit/` — **DaVinci edit kit, 22 clips** in 3 marker-coded groups (concert / improv /
  masterclass), DNxHR LB proxies, Lua (compile-verified with a real interpreter; all 22 media
  paths checked on disk), **plus an importable XML timeline** and a manual route.
- `deliverables/publish-manifest.json` — **10 posts** (2 reels × 5 channels). Postiz **dry-run
  PASSED: 0 errors, 0 problems.** NOT PUBLISHED. **RE-DATED 8/7 → Aug 10–15** (original 7/29–8/3
  window lapsed while awaiting approval). Fires on Denis's "go"; improv-reel posts 6–10 still
  need Deke's faces OK, or ship reel 1 only (posts 1–5).
- `REVIEW.html` — watch both reels + specs + open questions
- `TRIAGE.md` — file-by-file verdict on all 205 files + Deke's 7/28 notes

**🥁 HELD — the beatboxer / "marble dust rain" reel.** Deke's best story: the beatboxer "rocked so
hard pieces of the ancient ceiling were sprinkling down." **Tawnya's close-ups are NOT in Dropbox
yet** (checked 7/28 23:00). When they land: cut her close-ups against our wide concert shots
(DJI_0042/0046/0048). Deke says the other concert performances probably aren't needed, but "the
pink lighting in the ancient chapel is pretty amazing" → concert = visual b-roll.

**🔑 THE RESOLVE GOTCHA (root cause of "scripts don't load media"):**
Resolve's **External scripting is OFF by default** — `Preferences > System > General >
"External scripting using" = Local`, then restart. Scripts also need a **project already open**
(they can't run from the Project Manager screen). Verified on this machine: Resolve's Python API
returns `None` until that pref is set, and **Python 3.13 hard-crashes** `fusionscript.dll`
(access violation) — it supports ≤3.11; 3.12 loads but still needs the pref. The kit therefore
ships THREE routes: Lua script / manual drag-in / XML timeline import. Also note **free Resolve
on Windows cannot decode the DJI 4K HEVC** — that's why the kit points at proxies.

**⚠️ STILL OPEN WITH DEKE (full list in TRIAGE.md + REVIEW.html):**
1. ~~Which room was the concert in?~~ → **partially answered 7/28: he calls it the "ancient
   chapel."** Those are his words, so copy may use them. **Still do NOT print a proper venue
   name** — it looks like St. Donatus, but the 2026 program puts the finale at the Roman Forum
   and a different festival uses that church the same month. Becki Hine / Maddie Zahm class of error.
2. **Anyone we may name/credit?** Nobody is named (possible minors). The improv reel shows many
   faces in close-up — worth an explicit OK before it goes live.
3. **When do Tawnya's beatboxer close-ups land?** They unlock the marble-dust reel.
4. Does an organizer-filmed full session exist? Without one, no long-form YouTube teaching video
   is buildable from this drop.
**Goal:** Deliver Deke's July asks: no-barbershop posters (16:9) + recut of his most popular video via the full branded pipeline; Skool intro videos rebranded per Deke's 7/16 direction. **NEW (7/19): self-running Skool growth routine so Denis doesn't drive each batch by hand.**

## ✅ CURRENT (2026-07-27 evening) — BOTH v2 RENDERS DONE **AND QA-PASSED**

**Files (ready for Denis to watch):**
- `C:\Users\lafla\claude_projects\deke-video-pipeline\deke-brand\out\annabelle-branded-v2.mp4` — 1585.19s, −16.8 LUFS, 717 MB
- `C:\Users\lafla\claude_projects\deke-video-pipeline\deke-brand\out\tramack-branded-v2.mp4` — 1629.91s, −17.0 LUFS, 2.2 GB

**QA verified on frames (11 spot checks):** caption word-sync EXACT at 0:12 (the old fault
spot), 10:00/13:20, and 26–27 min into both videos; quote cards land on the spoken line
(annabelle 599.9/1167.7/1431.1); TIP #5/#7 chapter cards correct; guest labels correct incl.
**Renée Tramack** é; "FIRST IN 88 YEARS" fact card lands on "the first…". Durations match
predictions to 0.05s. Renders self-verified by the script (VERIFY block OK ×2).
**Known low-stakes gap:** annabelle burned captions go sparse ~1263–1279s — the deployed
final-cut SRT under-transcribed that patch (same on YouTube SRT); words shown match what's
deployed. Fix only if Denis notices it.

**Next:** Denis watches both → YouTube upload per `total-vocal-skool/UPLOAD-TOMORROW.md` →
paste URLs back. ⚠️ Message Annabelle before her interview goes public.
**Live dashboard** (auto-refreshing, shows final state): `C:\Users\lafla\claude_projects\deke\RENDER-STATUS.html`
(watcher: `deke-video-pipeline/pipeline/render_dashboard.py` — say "restart the render
dashboard" to re-arm it for future renders).

**How we got here (7/27 pm):** re-cut both jobs per the plan below.

**Refined root cause (the 7/27-am note was only half the story):** the annabelle job's
`cuts.json` (564 clips) and `whisper.json` were timed against the UNCUT 1922.9s source, but
`render_embellished.sh` stages the ALREADY-EDITED `FINAL-v3.mp4` (1575.7s — clean unbranded
edit, approved v3 audio). The 564-clip list also summed to 1570.9s ≠ 1575.7s, so it wasn't even
an exact reproduction of the approved edit. Applying a source-relative cut list to an
already-cut file compounds drift — that is what Denis saw at 0:12. Tramack's geometry was fine
(4 clips against the uncut source it really stages, matching the shipped 27:00.4 edit); it only
failed provenance because its clip `text` fields were human summaries, not transcript words.

**What the re-cut actually did:**
- **Annabelle rebased onto FINAL-v3 itself:** deployed name-verified SRT force-aligned to
  `annabelle_FINALCUT.wav` with wav2vec2 (`align_v2.py`) → word-level `whisper.json` on the
  final-cut timeline (5,308 words, 2 one-word fallbacks); `cuts.json` = single identity clip
  0→47222 @29.97; chapters + quote cards re-anchored word-precisely (old values drifted +0.7s
  early → +7.8s late). Backups: `whisper-source-timeline.json.bak`,
  `cuts-source-timeline.json.bak`, `chapters.json.bak-preanchor`.
- **Tramack:** frames untouched; clip `text` regenerated from its corrected transcript via new
  tool `pipeline/refresh_cut_text.py` (4,390 words assigned).
- **`render_embellished.sh` hardened:** preflight now gets `--source`, so staging a file the
  job's timelines don't describe is caught before rendering.

**After renders finish → QA before calling them final:** durations (annabelle ≈1585.1s,
tramack ≈1629.9s), caption-sync frame checks early/mid/late, loudness (annabelle ≈−16.x), quote
cards visible at 599.9/1167.7/1431.1 (annabelle branded timeline).

## 🆕 RESOLVE PRE-RENDER REVIEW SOP (built 2026-07-27 pm, Denis's ask)

**SOP:** `C:\Users\lafla\claude_projects\deke\SOP-RESOLVE-PRE-RENDER-REVIEW.md` — open any job
in DaVinci Resolve with EVERY layer on its own track before a final render; edit/move/delete
cards, retype captions, add content; two finishing lanes (A: ExportEdits → fold back into
chapters.json → pipeline render ships · B: Deliver from Resolve for one-offs).
**Denis's follow-along workbook (HTML, checkboxes persist per browser):**
`C:\Users\lafla\claude_projects\deke\SOP-RESOLVE-REVIEW-GUIDE.html` — 9 parts, from opening the
kit through cuts/captions/b-roll/stickers/effects/audio (Fairlight EQ + FairlightFX, loudness
target −16) to Deliver-page export and the ExportEdits hand-back. Screenshot-verified 7/27.

**New tooling behind it (typechecked; live render test pending — must NOT run while a pipeline
render is in flight, shares job-props.json):**
- `deke-brand/src/OverlayItem.tsx` + Root comps `OverlayItem` (one embellishment, transparent,
  exactly its on-screen life) and `BrandCard` (standalone intro/outro card incl. sting)
- `pipeline/export_review_kit.py <job> [--body mp4] [--captions-mov]` — runs the SAME preflight
  gates, renders per-item alpha ProRes 4444 MOVs, remuxes body to MOV+PCM, emits + installs
  `DekeReview_<job>.lua` (auto-builds the layered timeline V1–V5 + colored markers) and
  `DekeReview_ExportEdits.lua` (dumps manual tweaks to `review-kits/_resolve-edits/` for
  folding back into JSON). Kits land in `deke-video-pipeline/review-kits/<job>/`.
- Tramack kit needs `--body <academy>/2026-07-19-ne-barbershop-interview/05-deliverables/video/
  *FINAL.mp4` (raw DJI is HEVC — free Resolve on Windows can't decode it).
- **✅ SMOKE-TESTED 7/27 evening on annabelle** — kit built end-to-end (11 overlay items, body
  remux, Lua installed) and is ready at `deke-video-pipeline/review-kits/2026-07-25--annabelle/`.
  Two bugs found + fixed in the builder: (1) truncated filenames carried a Unicode ellipsis →
  now ASCII (Lua matches media BY NAME); (2) **overlays rendered with no alpha channel** —
  Remotion needs `--pixel-format yuva444p10le` on top of `--prores-profile 4444`, else every
  "transparent" card is an opaque black rectangle. All 12 MOVs verified `yuva444p12le` + visual
  frame check (TIP #5 card on true transparency).

**NEW GATE — `deke-video-pipeline/pipeline/preflight.py`** (built at Denis's request after this
incident, wired into `render_embellished.sh` so it cannot be skipped):
```
python pipeline/preflight.py <job_dir> [--source /intended/source.mp4] [--skip-audio]
```
Checks (1) is `cuts.json` older than `whisper.json`; (2) do the cut list and transcript agree on the
words (<90% overlap = different transcripts); (3) is the staged `source.mp4` the intended file and is
its audio actually processed (not raw −30 LUFS); (4) do captions fit the cut timeline.
**Verified it FAILS both bad jobs:** annabelle (stale cuts.json), tramack (69% overlap).

**Everything else is DONE and verified — do not redo:**
- Annabelle audio v3 (`...-FINAL-v3.mp4`) — −16.7 LUFS, LRA 5.5, Denis approved variant "F"
- Both caption SRTs rebuilt from final cuts, QA-passed, deployed (backups `.OLD-whisper-small`)
- Names verified: **Becki Hine** (not Becky), **Maddie Zahm** (not Zahn), **Clay/Melody Hine**,
  **SingUnited** (Denis's catch — Sweet Adelines rebranded May 2026), "mother's chorus" (not porous)
- Melody Hine IS Clay & Becki's daughter (confirmed by Deke)
- 0:40 speaker = **Renée Tramack** (resolved from the transcript itself)
- YouTube chapters verified line-by-line for BOTH videos (4 of 8 had drifted on Barbershop)
- Tags regenerated via the `youtube-tags` skill + VidIQ (334 / 348 chars, both under the 500 cap)
- Descriptions: Annabelle credited by name; links restructured on both
- Embellishment layers built, typechecked, data verified + de-overlapped
- Postiz YouTube is CONNECTED ("Deke Sharon", all 7 platforms eligible)

**Still open after the re-render:** upload to YouTube → paste URLs back → fill `[VIDEO URL]`
placeholders → Skool paste blocks → Postiz dry-run. Kit: `total-vocal-skool/UPLOAD-TOMORROW.md`.
⚠️ Message Annabelle before her interview goes public — student, class assignment, her work.

## 🔊 THE AUDIO RECIPE — LOCKED 2026-07-27 (Denis approved "F")

**This is now the standard for any roomy/weak Deke interview audio. Follow it; do not improvise.**

```
1. extract audio            → 44.1 kHz mono mp3
2. ElevenLabs Audio Isolation via Fal   ← the step that actually works
     POST https://fal.run/fal-ai/elevenlabs/audio-isolation   {"audio_url": ...}
     (upload first: POST https://rest.alpha.fal.ai/storage/upload/initiate?storage_type=fal-cdn-v3)
     needs $FAL_KEY (set in user env). ~$3 per 30-min interview.
3. warmth EQ "F"            ← fitted to Tramack's measured speech spectrum
     equalizer=f=150:t=q:w=0.9:g=4.0, f=300:w=0.9:g=3.5, f=1100:w=1.0:g=2.5,
     f=3000:w=1.2:g=-3.5, f=6000:t=h:g=-7.0, f=11000:t=h:g=-8.0
4. loudnorm=I=-16:TP=-1.5:LRA=11   ← SIMPLE. nothing else.
5. mux with -c:v copy       → no re-encode, no sync drift
```
Runner: **`scripts/repair-audio-ai.sh`** (generalised) · this job: `scripts/finish-annabelle-hq.sh`

**⚠️ QUALITY GOTCHAS — all three cost a re-render on 7/27, don't repeat them:**
1. **Upload LOSSLESS to the isolation API.** I first sent a 192 kbps mp3, so the AI enhanced already-damaged audio and preserved the compression artifacts (Denis heard them in Deke's voice). Fix = FLAC at native rate: **noise between words dropped 7.2 dB (−26.8 → −34.0)**. A 27-min interview is ~105 MB as FLAC; the upload accepts it.
2. **Never resample.** Source is 48 kHz — stay there. The first pass went 48k→44.1k→48k for no reason.
3. **ffmpeg's AAC encoder silently caps MONO at ~160–190 kbps** — `-b:a 320k` produced 175. Use `-af aformat=channel_layouts=stereo` to get a true ~230 kbps. (YouTube re-encodes anyway, so this matters least of the three.)

**On "add a compressor":** NO. Compression crushed take 1 to LRA 2.8 vs Tramack's 5.5 — that flattening IS the "manufactured" sound. v3 hits **LRA 5.5, dead on the reference**. Compression also makes isolation artifacts *more* audible by lifting the quiet parts where they live. A single gentle one is available behind `COMPRESS=1` in `finish-annabelle-hq.sh`, but the default stays clean.

**❌ REJECTED — do not reintroduce (all three failed Denis's ear):**
- **Spectral-subtraction de-reverb** (`scripts/dereverb.py`) → hollow **"metal pipe"**. Carving narrow bands makes what's left ring.
- **DeepFilterNet 3 local** → **nasal / squawky**. Free and fast (24× realtime CPU) but not broadcast quality.
- **Stacked dynamics** (2 compressors + speechnorm + limiter) → crushed LRA to 2.8 vs Tramack's 5.5. **Dynamics are the tell**: the rejected takes scored *better* on reverb while sounding worse.
- **Full 24-band spectral match** → over-corrected to −28 dB up top, muffled. Surgical ≠ better.

**Why F works — the diagnosis was measurable, not taste.** Annabelle's mic vs Tramack's, average speech spectrum: 120–250 Hz **−4.6 dB** and 250–500 Hz **−2.8 dB** (missing warmth = "telephone"), 4–8 kHz **+16 dB** and 8–14 kHz **+15 dB** (brittle = "robotic"). F halves total tonal error 38.5 → 19.0 and lands the low-mids within 1–2 dB. **Bit rate was never the issue** — both files were already 320 kbps.

**Reference target for future jobs:** `footage/incoming/totalvocal-skool/NEBarbershop/DJI_20260719085450_0037_D_AI-ISOLATED-FULL.mp3` (Tramack, 44.1 kHz mono 320 kbps, LRA ~5.5, RT60 0.30s). A/B against it.

## 🔴 AUDIO + NAMES PASS (2026-07-26 pm)
- **ROOT CAUSE FOUND: Annabelle's interview audio was never processed.** Raw source = **−30.5 LUFS**, shipped "final" = **−30.3 LUFS** — the repair chain never ran on this one (NE Barbershop correctly got it, −16.8). That is why it sounds echoey/distant, not a tuning problem. Room measured **RT60 ≈ 0.54s**.
- **Fix built and measured.** New `scripts/dereverb.py` (spectral late-reverb subtraction + envelope sharpening — ffmpeg alone CANNOT de-reverb) + FM-style polish chain to −14 LUFS / −1.0 dBTP. RT60 **0.54s → 0.30s** at recommended strength 0.8.
- **→ DENIS: pick a strength** (gentle 0.6 / **balanced 0.8 recommended** / aggressive 0.95) at `interview-audio-repair/annabelle-v2/LISTEN.html`. Then full 26-min render (~10–15 min, video stream copied, no re-sync risk).
- **NAME FIXES APPLIED** to both NE Barbershop SRTs (`.bak-prename` backups kept): `Becky Hine` → **`Becki Hine`** (she spells it with an i — LinkedIn, Song of Atlanta, BHS 2016 Reno program); `famous ranger` → `famous arranger`.
- **Verified spellings (HIGH confidence, primary sources):** **Clay Hine** (BHS Hall of Fame 2024, quartet FRED, Atlanta Vocal Project) · **Becki Hine** (Song of Atlanta Show Chorus, Sweet Adelines) · **Melody Hine** (their daughter, arranger) · **Maddie Zahn** (wrote "Mothers and Daughters"). Clay + Becki are married. NOT associated with quartet "Sidekicks".
- **`Maddie Zahn` → `Maddie Zahm`** — corrected in all 3 NE Barbershop files. Confirmed independently (MusicBrainz exact match + barbershoptags.com). She wrote "Mothers & Daughters" (released 2025-05-02; title uses an ampersand).
- **✅ THE PERFECT-100 CLAIM IS VERIFIED TRUE — do not let anyone "correct" it.** A research pass claimed the 100.0 belonged to "At Your Mother's House" instead. That was WRONG — it came from a column-major text dump of the PDF. Re-extracted the [official 2026 Quartet Finals OSS](https://files.barbershop.org/PDFs/Scores/BHS-2026-International-Convention-Quartet-Finals-OSS.pdf) **with x/y coordinates**: on the GQ block, row `Mothers & Daughters [Melody Hine]` reads `93.8 | 100.0 | 94.8 | 96.2` and the 100.0 sits at x=803 under the **PER** header (x=808). PER panel = 4 judges (Lagos, Ross, Weatherbee, Wood) → a perfect 100 from every performance judge. Local copies: `interview-audio-repair/annabelle-v2/oss.pdf` + `oss.txt`.
- **GQ verified facts:** won 2026-07-04, St. Louis · 6,723 pts / 93.4% · first non-male quartet in BHS's 88-year history · **Amanda Sandroni** (tenor), **Katie Gillis** (lead), **Ali Hauger** (bari), **Samantha Tramack** (bass).
- **✅ NE BARBERSHOP CAPTIONS REPLACED 2026-07-27.** Re-transcribed from the **FINAL CUT** with large-v3 + verified glossary → **408 cues, spans 00:27:00.36 vs a 00:27:00.40 video** (timing now correct). Swapped into both `05-deliverables/video/...FINAL.srt` and the perfect-cut `6 CAPTIONS (C).srt`; old files kept as `.OLD-whisper-small`. Passes `scripts/caption_qa.py` with only cosmetic warnings. All verified names present: Becki Hine, Clay Hine, Melody Hine, Maddie Zahm, SingUnited, Song of Atlanta, "mother's chorus".
- **NEW GATE: `scripts/caption_qa.py`** — run before any SRT replaces a shipped one. Checks timing vs real video duration (catches source-vs-final-cut desync), phantom words vs a reference, required/known-bad name spellings, empty+overlapping cues, chars-per-second. Verified it FAILS the old file and PASSES the new one. Usage: `python scripts/caption_qa.py FILE.srt --duration <sec> [--compare REF.srt]`.
- **⚠️ One line still unresolved (low stakes):** ~19:25 Deke imitates people requesting arrangements; whisper heard "Gibney Ford" / "gimme for it" / "gimme David". Audio is genuinely mangled there. Captioned as *"Oh, I heard this amazing arrangement, gimme, gimme!"* — conveys the sense without inventing a name. Ask Deke if it matters.
- **(historic) Why the captions had to be redone:** Denis has now caught **four** errors by ear in a file that passed all four approval gates. Machine-diff vs a clean large-v3 pass: the shipped SRT contains **91 words that do not exist** in the clean transcription (`bacapella`, `barbershot`, `cherenette`, `euranger`, `grittets`, `dionis`, `blana`…) and is **386 words SHORTER** — it drops real speech. Individually patched so far: `Becky→Becki Hine`, `famous ranger→famous arranger`, `Maddie Zahn→Zahm`, `mother's porous→mother's chorus`, `Why stare at me→Why start with me`, `judge in [garble]→judge in SingUnited`. **Patching one-by-one is the wrong fix.**
- **⚠️ BLOCKER on swapping in the clean file:** `interview-audio-repair/annabelle-v2/nebarber-RETRANSCRIBED.srt` (418 cues, all names verified) is transcribed from the **UNCUT source (29:16)**, but the finished video is **26:59** — the edit removed ~2.3 min. **Dropping it in as-is would desync every caption.** It must be re-aligned to the final cut (transcribe the FINAL mp4, not the source) before it can replace the shipped SRT. Until then the shipped SRT stays, with the 6 patches above applied.
- **⚠️ STILL GARBLED, needs Deke/Denis:** the phrase after "Becki Hine, director of ___" (whisper flip-flops: "Sondland"/"Song of Atlanta"?) and "a judge in ___" ("Monsignor United"/"Mancini United"?). Per PLAN line below, "Monsignor United" is a KNOWN old-`small`-model bug — **these SRTs predate the retranscription fix and should be regenerated with large-v3 + glossary**, not hand-patched.

## ⚠️ NEXT SESSION START HERE → read `total-vocal-skool/RESUME-HERE.md` first (2026-07-26)
- **Zagreb pack is LIVE and self-running.** 5 of 18 posts published (first reel went out 7/26 2:00pm ET); the remaining 13 publish through Thu 7/30 with no action needed — Postiz is server-side.
- **Four interview renders were KILLED when the session closed.** Restart with one command: `bash "C:/Users/lafla/claude_projects/deke-video-pipeline/pipeline/render_all_v2.sh"` (~30 min, unattended) — or say "resume the interview renders".
- **Transcription was broken and is now fixed at the source.** Old captions used whisper `small` with no domain vocab ("burger shop", "Boko Harami", "Monsignor United"). Re-transcribed with large-v3 + domain prompt + glossary; all errors zero, verified on screen. New tools: `transcript_qa.py`, `retranscribe.py`, `align_v2.py`.
- **Renders are now 1080p, not 4K** (Postiz rejects >1920×1080). ~4× faster. Disk hit 97% — reclaimed ~12 GB.

## Older notes (2026-07-25)
- **DENIS'S ONE JOB: upload 2 videos to YouTube, paste 2 URLs back.** Both interviews (Tramacks + Annabelle) are fully built and gate-approved; only the YouTube link is missing. Paste-ready kit — files, titles, descriptions, tags, thumbnails, verified chapters: **`total-vocal-skool/UPLOAD-TOMORROW.md`**. On URLs → fill `[VIDEO URL]` placeholders → publish-manifest → Postiz dry-run gate → editable drafts (never live).
- **Dropbox share is LIVE and syncing locally** at `C:\Users\lafla\Dropbox\TotalVocal Skool` — no rclone needed for synced folders. Zagreb pulled + processed 7/25.
- **Zagreb package shipped 7/25:** `total-vocal-skool/zagreb-2026-07/deliverables/` — 52.6s 16:9 short + 3 vertical reels (tunnel / klapa / city) + copy master. **Open question for Deke:** was the Grič Tunnel singing a klapa group, and did he hear klapa live? Copy is written to work either way, but his answer sharpens it a lot.
- Tramack thumbnail built 7/25 (was missing); both thumbnails now have YouTube-safe 1280×720 JPGs (<2 MB).

## Superseded (7/19 context, kept for history)
- **The front door is BUILT (7/19 pm), waiting on Denis's one-time Dropbox setup.** `deke/scripts/dropbox-ingest.mjs` (check/pull/probe/apply/status, rclone transport) + `dropbox-watch.json`; Stage -1 TRIAGE wired into content-pipeline SKILL.md + deke client.json. Denis's setup steps: `total-vocal-skool/FOOTAGE-HANDOFF-SETUP.md` (create Dropbox 2TB account → add Deke's shared folder → `rclone config` → verify folder name in watch config). Once done: "check deke's dropbox" → pull interview → `repair-audio.sh` → A/B → run content-pipeline for deke. NOTE: confirm which interview is the real one — local `IMG_6166.mov` (18m, audio ok) vs Dropbox `DJI_20260719085450_0037_D.MP4` (~8 GB).

## Decisions locked
- **2026-07-19 pm (Denis): ingestion = Denis buys his own Dropbox 2 TB (Plus, ~$12/mo).** Deke keeps dropping in Dropbox unchanged (Google Drive freezes on his device; per-file links = too much friction for him). Deke's shared folder added to Denis's account → rclone per-file resumable pulls. Free tier impossible (joined shares count against quota; folder is 16.8 GB).
- **2026-07-19 pm (Denis): Stage -1 TRIAGE approved as designed** — ffprobe + 90s loudness probe (free), eyes-on only if ambiguous (quoted), approval manifest gates everything; main → Inbox, b-roll → `approved-broll/`, rest skipped.
- **2026-07-19 (Deke's 2-version model, Denis's routing calls): Total Vocal Skool growth = content-pipeline (client `deke`) + a front door to build; NOT a parallel routine.** Per source video, 3 lanes: (1) 30s vertical teaser → all socials + Skool CTA tile; (2) full letterbox recut → Skool "Too Many Notes" series (own category) AND socials; (3) atomized quote-posts/reels drip between drops. ONE approval gate — everything auto up to review, auto-publish after. Backfill Postiz from the 5 finished recuts NOW so accounts stop being dark. Strategy: `total-vocal-skool/SKOOL-GROWTH-STRATEGY.md`; routine: `total-vocal-skool/TOTAL-VOCAL-ROUTINE.md`; state: `total-vocal-skool/CONTENT-LEDGER.md`. Trigger: Denis says "run the Total Vocal loop".
- **2026-07-16 (Deke via Denis): NO Too Many Notes intro/outro on Skool community videos.** They open/close on a quiet Total Vocal splash card instead (navy, "TOTAL VOCAL" + gold underline; outro adds "JOIN THE COMMUNITY" + skool.com/deke pill — CTA overlay retired on these). Implemented as `brand.splash: true` per job; splash durations = 105/122 frames, identical to the old clips, so no retiming anywhere. YouTube refactors keep Too Many Notes.
- Posters: two variants, both 16:9 landscape, zero barbershop mentions — (1) a cappella/vocal harmony welcome, (2) Skool-community framing ("Everyone who loves singing belongs here")
- Poster look: same navy #12151F / gold #D8A33E system as BHS poster; heroes = tv-deke.jpeg (right-crop) and tv-banner.jpeg
- Video: "Sing like an Electric Guitar" (R-utZM_PUf8) — Deke's #1 most-viewed ever (90,554 views), zero barbershop content
- Recut design: cold open = electric-guitar payoff (source 164.41–178.61) → Deke's own Too Many Notes logo intro (0–3.5s) → full body (demos preserved, no gap-trimming — gaps are singing) → source outro logo with end-screen zones
- B-roll: 4 nano-banana-pro stills (kazoo/strings/theremin/guitar), placed AFTER the burned-in gold instrument titles, not over them

## Done
- [x] **2026-07-19 pm: Front door built + sideways session reconciled.** `scripts/dropbox-ingest.mjs` (check/pull/probe/apply/status; rclone transport; ledger; probe smoke-tested on IMG_6166.mov: 18m08s, -19.5 LUFS) + `scripts/dropbox-watch.json`. Stage -1 section added to content-pipeline SKILL.md; `ingest` block added to deke client.json. FOOTAGE-HANDOFF-SETUP.md rewritten for the 2TB flow; TOTAL-VOCAL-ROUTINE.md stripped to thin wrapper pointing at the skill; empty `footage/2026-07-19--ne-barbershop/` deleted; memory updated. KEEP list confirmed: SKOOL-GROWTH-STRATEGY.md, CONTENT-LEDGER.md, repair-audio.sh.
- [x] **2026-07-17: Section-specific splash screens.** Splash intro title/kicker now data-driven (`brand.splashTitle`/`splashKicker`, defaults WELCOME / To Total Vocal). Arrangements = "ARRANGEMENTS", Warm-ups = "WARM-UPS"; redundant classroom tile b-roll at 0:03.5 removed from Arrangements (Warm-ups' tile at 0:38 kept — mid-video, not redundant). Both finals re-rendered into their packages; Resolve kit rebuilt with per-section `splash intro - <LABEL> (C).mov` + Lua reinstalled. ⚠️ INCIDENT: staged `source.mp4` was a hardlink to the raw warm-ups DJI (`DJI_20260716004425_0021_D.MP4`) — overwritten during staging; that file now contains ARRANGEMENTS footage. True warm-ups master survives as the 4K `1 WATCH - final video (C).mp4` (full-length, no cuts) which is now the render source. Re-copy the raw from the SD card if it still exists. Staging rule added to skill: always `rm` staged source.mp4 before copying.
- [x] `total-vocal-skool/acappella-poster-169.{html,png,pdf}` — 1920×1080 + 16:9 PDF
- [x] `total-vocal-skool/skool-community-poster-169.{html,png,pdf}`
- [x] Popularity sweep: 58/81 channel videos ranked by views (scratchpad/deke_views_sorted.txt; 23 unlisted/unavailable)
- [x] Job `deke-video-pipeline/jobs/2026-07-14--electric-guitar/` — cuts.json, chapters.json (introClip 0–105, outroClip 6936–7058, lead_in 3.5035 w/ brand override), captions retimed (614 words)
- [x] B-roll generated + staged in deke-brand/public/job/broll/
- [x] Preview render QA'd — fixed stray "Now" caption bleed (out_frame 5354→5353)
- [x] Package partials in `Downloads/deke-pipeline-test/electric-guitar-recut/`: XML, SRT, cut data, upload kit (5 title options), 4 real-footage thumbnail grabs
- [x] Fixed Denis-reported flash frame at 17.7s (join cold-open→body): source frame 107 still showed the Too Many Notes intro card → clips[1].in_frame 107→108, re-rendered, package refreshed (MP4/SRT/cut data/XML)
- [x] One-click re-render tooling: `deke-video-pipeline/RERENDER.bat` + `pipeline/rerender.py` + `EDIT-YOUR-VIDEO.md` — Denis edits cuts.json in Notepad, double-clicks, done. Validated end-to-end (both jobs rendered through it). Per-job package filenames via chapters.json package_mp4/package_srt/package_cuts
- [x] New `DekeShort` 1080×1920 Remotion composition (punch-in → animated zoom-out to blur-fill strip via chapters.json shortCam; big word-highlight captions; title overlay; progress bar)

- [x] 30s vertical Short for Deke: job `2026-07-14--electric-guitar-short` (source 158.3–189.8s: "is this worth it?" hook → guitar demo → "The electric guitar." → "It's spit.") — QA'd, delivered as `electric-guitar-short.mp4` (31.5s, 1080×1920) + SRT + XML in the package folder

## In flight
- **`2026-07-19-ne-barbershop-interview` — ALL 4 GATES APPROVED 7/19 evening (full pipeline in one session).** Angle A "History was just made"; 29:18→27:00 cut; copy bundle locked (essay, 10 quote-posts, 4 reels, HARMONY DM w/ skool.com/deke funnel); deliverables at `claude-academy/1- Youtube Production/pipeline/Projects/deke/2026-07-19-ne-barbershop-interview/05-deliverables/`. **BLOCKED on Denis: YouTube upload of FINAL.mp4 (+SRT+tags) → paste URL → fill [VIDEO URL] placeholders → Stage 6 Postiz dry-run gate.** Then optional: branded Skool render (splash bookends) + DekeShort teaser. Spend this run: ~$3.13.

## Next up
- Denis reviews the branded MP4 + picks a title from the upload kit, then manual YouTube Studio upload (SRT as CC)
- Flag any bad cuts conversationally → fix cuts.json → re-render

## Blockers (waiting on Denis / external)
- **Dropbox one-time setup (Denis, ~10 min):** create account + 2TB plan → "Add to my Dropbox" on Deke's share (or Deke invites denis@theagentfactory.ai) → `rclone config` (browser OAuth) → `rclone lsd dropbox:` and fix folder name in `scripts/dropbox-watch.json`. Unblocks: interview pull + repair + first real pipeline run.
- vidIQ credits exhausted (free plan) — yt-dlp used for popularity; tags/titles gut-checked instead of vidIQ-scored

## Open questions
- Deke said "maybe do options / maybe do both" — second candidate if he wants another: "Creative Vocal Arranging in 4 Steps" (53k views, also barbershop-free)
