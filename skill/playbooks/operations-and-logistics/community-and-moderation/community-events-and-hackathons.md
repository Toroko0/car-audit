---
id: operations-and-logistics/community-and-moderation/community-events-and-hackathons
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [hackathons, community-events, judging, prizes, logistics]
file_types: ["*.json", "*rubric*", "*rules*", "*schedule*"]
---
# Domain Playbook: Community Events and Hackathons

*Covers: Online/hybrid hackathons, game jams, community challenges, judging rubrics, prize compliance, and anti-cheating controls.*

## Map
- **Eligibility, Rules & IP Ownership:** Verify crystal-clear rules on team size caps, pre-existing code vs. greenfield start time, open-source license requirements, and participant IP ownership.
- **Submission Portal & Hard Cutoff:** Confirm submission platform (Devpost/itch.io/custom), required artifacts (live repo + 3-min video + deployed link), and explicit grace window for last-minute uploads.
- **Judging Rubric & Calibration:** Audit weighted scoring criteria (e.g., 30% utility, 30% execution, 20% originality, 20% presentation), conflict-of-interest recusal, and tie-breaker rules.
- **Mentor & Helpdesk Routing:** Map mentor office-hour shifts across time zones and dedicated tech-support channels for sponsor APIs/credits.
- **Prize Eligibility, Tax & Sanctions Payout:** Check country eligibility, minimum age, KYC/tax forms, and payout rails *before* announcing cash bounties.

## Simulate
- **Submission-Minute Crash Test:** Assume `65%` of all teams hit Submit in the final `15 minutes` before deadline: verify portal concurrency, video upload limits (link to YouTube/Loom vs. 500 MB direct upload), and clear UTC countdown timer.
- **Judging Throughput Math:** Compute `Total Judge Hours = (Submissions * Judges_Per_Entry * 8_min) / 60`. Example: 180 entries * 3 judges * 8 min = `72 judge-hours`! Flag any schedule giving 6 volunteer judges 24 hours after deadline to score 200 projects (guarantees rushed 45-second skims).
- **Pre-Built & AI-Generated Spam Screening:** Test how judges spot recycled 6-month-old GitHub repos, fake demo videos without working code, or 40 low-effort template clones competing for "participation swag."
- **Team-Matchmaking & Orphan Rescue:** Simulate a solo participant whose 2 teammates drop out on Saturday night: verify rule allowance for solo completion or late team merge before Sunday cutoff.
- **Sponsor API / Credit Outage Drill:** Simulate a sponsor's free API key quota exhausting at 14:00 Saturday: verify emergency backup credits and direct sponsor engineer escalation channel.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Final 5 minutes" portal collapse | 200 teams upload large ZIPs/videos at `23:57` | Upload servers time out; deserving teams miss cutoff and revolt in Discord |
| Impossible judging math | 250 entries reviewed by 5 judges in 1 evening | Judges skip repos/demos and award shiny slides over working software |
| Ambiguous IP / pre-built code rules | Teams submit mature startup codebases against weekend builds | Community cries foul when a polished commercial product sweeps top prizes |
| Unchecked regional prize sanctions | Winner lives in restricted payout region or is under 18 | Public winner announcement followed by ugly legal prize disqualification |
| Popular-vote Sybil rigging | "Community Choice" decided by unverified public likes | Bot rings and Discord vote-begging spam decide winners in minutes |
| Vague or conflicting timezones | Deadline says "Sunday Midnight" without UTC offset | Half of global teams miss submission by 5–12 hours |
| Ghost mentors during night hours | Sponsors only staff Slack 09:00–17:00 EST | APAC/EU teams blocked on broken API keys for 14 hours of a 48h sprint |

## Edge Cases
- **Broken live demo during finals:** Winner's free-tier hosting sleeps or hits rate limit when judges click the link 3 days post-event; requires mandatory 2-minute recorded video walkthrough at submission!
- **Co-founder / team prize split dispute:** 4-person team wins $5,000, then splits after submission arguing over who gets the payout.
- **Malicious repo submission:** Disgruntled or adversarial entrant submits a repo containing an `npm postinstall` credential stealer run by careless judges locally.
- **Tie-score at top 3:** Two projects tie to two decimal places with no tie-breaker rubric or split-prize rule.
- **Hardware / API paywall surprise:** Hackathon requires paid third-party GPU/API credits that newcomers cannot afford without working promo codes.

## Personas
- **Last-Minute Submitter (T-4 Minutes):** Uploads video, repo link, and teammate handles under panic; tests deadline timezone clarity and lightweight submission fields.
- **Overworked Volunteer Judge:** Reviews 30 projects in 3 hours; tests mandatory 2-min demo videos, standardized rubrics, and safe sandboxed judging (never blindly `npm install` unknown code on host!).
- **Solo / Dropped-Teammate Entrant:** Loses team support mid-weekend; tests matchmaking channels and solo-eligibility rules.
- **Pre-Built / Sybil Gamer:** Submits an older repo or buys likes for Community Choice; tests commit-history window checks and verified-voter rules.
- **Global Winner (Outside HQ Country):** Tests clear prize-eligibility country list, age rules, and timely tax/payout execution within 30 days.

## Line-Level & Implementation Checks
- **Explicit UTC Cutoff Timestamps:** Verify every submission deadline, judging window, and demo slot includes `YYYY-MM-DD HH:MM UTC` (no bare "midnight" or un-offset local times).
- **Rubric Weight Sum = 100%:** Check every judging rubric table/JSON to confirm criterion weights sum to exactly `100%` and include an explicit tie-breaker rule.
- **Judging Throughput Math:** Verify `(Expected_Submissions * Judges_Per_Entry * 8_min) / 60 <= Total_Judge_Hours` and `<= 20` entries per judge per round.
- **Pre-Existing Code & IP Clauses:** Confirm rules state exact repo-creation cutoff timestamp, allowed OSS licenses, and participant IP ownership before registration opens.
- **Prize Country & Age Eligibility:** Verify prize terms list excluded sanctioned regions, minimum age (`18+` or parental consent), and team-split payout formula.
- **24/7 Mentor Coverage:** Check mentor shift schedule for any `> 4-hour` unstaffed gap across Americas, EMEA, and APAC time zones.
- **Sandboxed Judging & Video Fallback:** Confirm judging runbook requires a `<= 3-min` recorded demo video and prohibits running `npm install`/`pip install` on un-sandboxed host machines.

## Verification Commands
```bash
# Flag ambiguous deadlines ("midnight", "TBD") or missing UTC offsets in rules/schedules
rg -n "TBD|TODO|midnight" *rules* *schedule* *.md 2>/dev/null || true

# Verify judging rubric weights sum to 100%
python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); total=sum(c["weight"] for c in d["criteria"]); assert total==100, f"Weights sum to {total}%"' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require a `<= 3-minute` recorded demo video and explicit UTC timestamped deadline (`YYYY-MM-DD HH:MM UTC`) on every hackathon entry, and cap judging load at `<= 15–20` entries per judge via two-round triage.
- Publish exact country/age payout eligibility, pre-existing code rules, and IP ownership terms on the registration page *before* team formation begins.
- **Community Event Without Named Code of Conduct Escalation Path**: Publishing a generic Code of Conduct without naming on-duty incident responders and a private reporting channel leaves attendees unable to report harassment in real time. Publish an explicit incident-response contact and escalation SLA before doors open.
- **Hackathon Rules Omitting Intellectual Property Ownership Terms**: Running a public hackathon without explicit IP ownership and open-source licensing terms deters experienced teams or triggers post-event ownership disputes over winning prototypes. State clearly that participants retain IP unless otherwise agreed.
- **Hackathon Demo Day Without Pre-Recorded Video Fallback**: Requiring live-only demos on venue Wi-Fi without collecting a 2-minute fallback video causes cascading schedule overruns when laptops or network adapters fail. Require teams to upload a short backup demo video before judging starts.
- **Uncalibrated Hackathon Judging Rubrics Cause Tie-Break Disputes**: Running a hackathon without weighted scoring criteria and a pre-announced tie-breaking rule produces inconsistent judge scores and winner disputes. Publish weighted rubric criteria and deterministic tie-breakers before submissions close.
- **Hackathon Judging Rubrics Without Tie-Break Rules**: Running multi-judge hackathon evaluations without weighted criteria, score normalization, or explicit tie-breaking procedures creates inconsistent finalist selection across judge tracks. Normalize per-judge distributions, require written rubric rationale, and define a deterministic tie-break sequence in advance.
- **Hackathon Prize Payouts Delayed Without Tax Form Collection**: Announcing cash prizes for international hackathon winners without clarifying tax-withholding forms, bank-transfer rails, and payout timelines upfront creates frustrating post-event disputes. Publish payment eligibility rules before registration closes and collect tax documentation immediately upon winner confirmation.
- **Hackathon Solo Registrant Team Matching**: Offer a facilitated team-matching session before kickoff and a clear path for unmatched solo registrants to join teams; leaving formation entirely to participants can strand individuals before work begins.
- **Community Hackathon Running Uncalibrated Multi-Judge Scoring**: When hackathon tracks split submissions across different judge panels without score normalization or shared rubric anchors, harsh panels penalize strong teams arbitrarily; normalize z-scores per panel or calibrate with a sample submission.
- **Hackathons Without Team-Size Caps or Repo Freeze**: Hosting a hackathon without a maximum team-size limit or hard submission freeze lets oversized pre-built teams dominate prizes and push commits after the deadline. Cap teams at 4 to 5 members and lock submission repositories at judging start.
- Cutting off hackathon video and repo uploads rigidly at the deadline minute locks out teams hit by slow conference Wi-Fi during final commits. Publish a clear submission checklist earlier, run a dry-run upload check hours ahead, and allow a brief documented grace window for verified technical stalls.
- Send a concise three-question feedback pulse within 24 hours after community meetups or hackathons while details remain fresh. Delayed surveys sent two weeks later collect sparse, vague responses.
- Publishing a generic anti-harassment paragraph without naming an active onsite contact or confidential reporting email leaves attendees unsure who to alert during real incidents. Display specific reporter names, email alias, and immediate escalation SLA clearly on kickoff slides and event badges.
- Scoring hackathon demos on subjective impressions without pre-published weights and a tiebreaker rule breeds finalist disputes. Lock weighted criteria and assign judges non-overlapping tracks before submissions close.
- When hackathon rubrics sum unweighted judge scores with no tie-breaker, tied finalists delay awards and erode participant trust; declare a ranked criterion such as working demo completeness as the tie-breaker in advance.
- Scoring hackathon demos without a pre-defined tiebreaker criterion and normalized judge scale lets one generous scorer skew final rankings; calibrate judge scores per rubric bucket and lock tiebreaker priority before demos start.
- Score hackathon submissions against both a working live build or recorded demo and repository commit timestamps inside the event window. Judging slide decks alone rewards vaporware presentations over functional prototypes built during the event.
- When every finalist presents live cloud demos over shared attendee Wi-Fi, bandwidth stalls disrupt judging scores; require short recorded backup videos uploaded beforehand for every presenting team.
- Publish a dedicated mentor help-queue board with explicit topic tags and office-hour shifts during hackathons rather than letting volunteers wander tables randomly. Ad-hoc roaming leaves quiet beginner teams unassisted for hours.
- Asking weekend hackathon teams to configure auth, hosting, and API keys from scratch burns the first day on setup errors and produces incomplete demos. Publish working one-click starter templates, sandbox keys, and clear judging rubrics ahead of kickoff.
- Opening hackathon submissions without structured team-formation prompts isolates solo newcomers who struggle to pitch skills mid-event. Open a tagged team-finder channel and brief kickoff mixer beforehand.
- When online hackathons advertise cash awards without publishing restricted regions and payout methods upfront, winners hit banking blocks afterward; state eligibility and payment rails clearly on the registration page.
- Advertising international cash awards before confirming banking rails and tax verification stalls prize payouts and damages organizer reputation. Publish eligibility and payout timelines before kickoff.
- Scoring hackathon submissions exclusively on polished pitch slides without checking runnable prototypes rewards vaporware presentations over genuinely functioning technical builds. Split judging criteria explicitly across working execution, code verification, and problem impact.
- State explicitly inside hackathon rules whether winning teams retain IP ownership and what open-source license applies to submitted demos before registrations open. Ambiguous prize terms deter experienced developers from submitting strong projects.
- When event shirts are ordered from guesswork averages before registration closes, popular and extended sizes run out early; collect attendee size preferences inside the registration form before printing.
- When event organizers book rooms counting only wall outlets, laptop-heavy teams trip breakers or run flat mid-event; map circuit load capacity and stage grounded power strips at every table before check-in.
- Packing participant tables with laptop power bricks on shared single-circuit extension cords blows breakers right before demo deadlines. Map table clusters to separate venue circuits before doors open.
- Assuming standard venue conference Wi-Fi can handle hundreds of simultaneous package installs stalls early build hours; pre-test dedicated bandwidth, disable captive-portal resets, and mirror heavy SDKs locally on LAN servers.

