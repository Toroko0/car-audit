---
id: business-and-finance/org-and-governance/hiring-and-interview-loops
pillar: business-and-finance
subdomain: org-and-governance
tags: [hiring, interviewing, scorecards, calibration, recruiting]
---
# Domain Playbook: Hiring & Interview Loops

*Covers: Job descriptions, role scorecards, structured interview loops, work-sample tests, and offer approval plans.*

## Map
1. **Outcome Scorecard**: Define what the hire must achieve at `90 days` and `12 months` before writing interview questions — avoid generic wishlist JDs.
2. **Signal-to-Stage Mapping**: Assign each competency (system design, debugging, stakeholder pushback, domain craft) to exactly one dedicated interviewer so 4 stages don't repeat the same trivia.
3. **Structured Rubric & Bar**: Anchor `1-4` rating anchors with concrete observed evidence examples ("strong hire" vs. "no hire" criteria), banning gut-feel "culture fit."
4. **Candidate Experience & SLA**: Map pipeline step timing (`<= 48h` feedback submission, total process `<= 2-3 weeks`), work-sample time caps (`<= 3-4h` or paid), and comp band transparency.

## Simulate
1. **Funnel Throughput & Interviewer Load Math**: Calculate recruiting capacity from historical pass-through rates:
   - Example: `100` applicants -> `15` screens (`15%`) -> `6` technical/work-sample (`40%`) -> `3` onsite loops (`50%`, `4` interviewers each = `12` interviewer hours) -> `1.3` offers -> `1` hire (`75%` accept).
   - Flag if hiring `5` engineers in `8 weeks` requires `150+` engineering interview hours without blocking roadmap capacity (`> 10%` team bandwidth!).
2. **Work-Sample Realism Check**: Walk the take-home or live exercise; does it mirror actual Day-30 job work, or test irrelevant whiteboard puzzles while ignoring code review, debugging, or cross-team tradeoffs?
3. **Interviewer Calibration Test**: Have two interviewers independently score one mock transcript against the rubric; if scores diverge by `>= 2` points, rubric anchors are too vague.
4. **Offer-Drop Risk Check**: Verify approved comp band, start date, relocation/visa lead time, and reference checks happen *before* final verbal excitement fades.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Unicorn" Kitchen-Sink JD | Requires 12 unrelated senior tools at junior pay | Qualified candidates self-select out; req stays open 6 months |
| 5 Identical "Get to Know You" Chats | Every interviewer asks resume walkthroughs | Wastes 5 hours; misses actual execution/debugging red flags |
| Unpaid 15-Hour Take-Home | Massive build-from-scratch project for early stage | Senior employed candidates drop out; selection bias to desperate |
| Pre-Debrief Anchoring | Manager Slack-shares "I loved them!" before scores | Groupthink overrides specific technical concerns in debrief |
| Uncalibrated "Culture Fit" Veto | Rejection based on "vibe" without behavioral evidence | Introduces bias and blocks diverse, high-performing thinkers |
| Comp Band Surprise at Offer | Salary expectations asked only after 4 interview rounds | 30% over budget at finish line; weeks of loop time wasted |

## Edge Cases
- **Internal Referral Fast-Track Skip**: Allowing founder/exec referrals to bypass structured work-sample stages creates costly mis-hires that are politically hard to manage out.
- **First-Hire-in-Function Trap**: Hiring a company's very first Head of Sales or Staff Security Engineer with zero internal domain experts to evaluate them requires bringing in an external calibrated advisor on the loop.
- **Slow Feedback Ghosting**: Taking `8` days after final round to decide loses top candidates who already hold competing offers expiring Friday.
- **Hidden Visa / Remote Tax Constraints**: Offering remote roles across unapproved states/countries triggers late EOR/legal blocks after offer acceptance.

## Personas
- **Time-Starved Senior Candidate**: Drops out immediately if asked for an unpaid 12-hour weekend project or 7 disorganized rounds.
- **Vague Hiring Manager**: Changes role priorities mid-search ("actually we need ML infra, not backend") after 20 screens.
- **Anchoring Executive**: Posts "must-hire!" in debrief channel before junior interviewers submit written scorecards.
- **Recruiting Ops Partner**: Tracks stage conversion bottlenecks, interviewer SLA breaches, and comp band alignment.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
