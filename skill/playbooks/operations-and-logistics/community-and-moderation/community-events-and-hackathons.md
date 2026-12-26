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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Require a `<= 3-minute` recorded demo video and explicit UTC timestamped deadline (`YYYY-MM-DD HH:MM UTC`) on every hackathon entry, and cap judging load at `<= 15–20` entries per judge via two-round triage.
- State explicitly inside hackathon rules whether winning teams retain IP ownership and what open-source license applies to submitted demos before registrations open. Ambiguous prize terms deter experienced developers from submitting strong projects.
- Send a concise three-question feedback pulse within 24 hours after community meetups or hackathons while details remain fresh. Delayed surveys sent two weeks later collect sparse, vague responses.
- When event organizers book rooms counting only wall outlets, laptop-heavy teams trip breakers or run flat mid-event; map circuit load capacity and stage grounded power strips at every table before check-in.
- Assuming standard venue conference Wi-Fi can handle hundreds of simultaneous package installs stalls early build hours; pre-test dedicated bandwidth, disable captive-portal resets, and mirror heavy SDKs locally on LAN servers.
