---
id: knowledge-and-communication/learning-and-habits/mentorship-and-coaching-plans
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [mentorship, coaching, career-growth, feedback, 1-on-1]
file_types: []
---
# Domain Playbook: Mentorship and Coaching Plans
*Covers: Structured 1:1 mentorship charters, technical/executive coaching tracks, onboarding buddy plans, and 90-day growth plans.*

## Map
- **Specific Growth Delta**: Define 1-3 concrete skill or behavior gaps (`current observable baseline -> target observable behavior in 90 days`), never vague "get more senior."
- **Role Boundary Clarity**: Separate Mentor (experience sharing/counsel), Coach (structured inquiry/practice), Manager (evaluation/comp), and Sponsor (advocacy in closed rooms).
- **Pre-Work & Agenda Ownership**: Place meeting prep, agenda submission (`>= 24h` prior), and action-item tracking on the mentee/coachee, not the busy mentor.
- **Practice & Stretch Rep Loop**: Map every discussion topic to a real upcoming work artifact (design doc review, difficult meeting roleplay, live presentation dry-run).
- **Exit & Cadence Review**: Include a 6-week midpoint check and 12-week graduation/renewal gate so mentorship doesn't drift into aimless coffee chats.

## Simulate
1. **Mentor Time-Cost Sustainability Test**: Sum mentor's total commitment (`prep + 1:1 + async review`). Keep mentor load `<= 60-90 min/month` (biweekly 30m + brief async) so senior mentors don't quietly ghost by Month 2.
2. **Agenda-to-Artifact Traceability**: Inspect the planned session topics; verify `>= 75%` of sessions tie to concrete pre-submitted artifacts or behavioral reps rather than open-ended "how are things going?" vents.
3. **Psychological Safety & Eval Conflict Check**: If the mentor is also the direct manager or promotion calibrator, test whether honest admission of struggle could penalize performance ratings; flag mixed-role plans lacking clear confidentiality rules.
4. **Missed-Session & Stall Simulation**: Simulate 2 cancelled meetings in a row due to product launch crunch. Verify async checkpoint fallback (Loom/2-bullet Slack update) keeps momentum alive without guilt.
5. **Measurable 90-Day Verification**: Test whether an independent observer at Day 90 could verify success using observable evidence (e.g., "led 2 architecture reviews independently with zero critical escalations") vs. subjective feelings.

## Line-Level & Implementation Checks
- **Observable 90-Day Delta**: Check each growth goal states `current baseline -> target observable behavior` verifiable by an independent observer at Day 90 (reject vague phrases like "be more strategic").
- **Mentor Load Ceiling**: Sum mentor time (`prep + 1:1 + async review`) per month and verify it stays `<= 60-90 min/month` with agenda submission placed on the mentee `>= 24h` prior.
- **Artifact-to-Session Ratio**: Confirm `>= 75%` of scheduled 1:1 sessions anchor to a concrete pre-submitted artifact (design doc, PR, deck, roleplay) rather than open-ended venting.
- **Manager-Mentor Confidentiality Boundary**: If mentor overlaps with performance/comp evaluation, verify an explicit confidentiality & non-retaliation clause in the charter.
- **Async Stall Fallback**: Check that consecutive cancelled meetings trigger an async Loom / 2-bullet update rather than silent drift.
- **6-Week & 12-Week Exit Gates**: Confirm explicit midpoint calibration (`Week 6`) and graduation/renewal decision (`Week 12`) dates are written into the charter.

## Verification Commands
```bash
# 1. Check mentorship charters and 1:1 templates for vague goals or missing dates
rg -n -i "TBD 2>/dev/null |TODO|be more (senior|strategic)|\[date\]" charter.md agenda*.md *.md || true

# 2. Verify every 90-day plan includes 6-week midpoint and 12-week exit gates
rg -n -i "week 6 2>/dev/null |midpoint|week 12|day 90|graduation" *.md || true

# 3. Lint Markdown formatting across mentorship docs
markdownlint *.md
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Aimless Coffee Chat | No agenda sent; "so, what do you want to talk about?" | Wastes 20 min warming up; relationship fades after 3 calls |
| Mentor-Carried Prep | Mentee expects mentor to assign curriculum and homework | Busy mentor burns out and cancels repeatedly |
| Therapy / Vent Spiral | Every 1:1 becomes complaining about leadership/peers | Zero skill growth or actionable behavioral change |
| Unverified Advice Copy-Paste | Mentee blindly applies mentor's 2015 playbook | Fails in mentee's distinct company stage or culture |
| Manager-Mentor Role Clash | Mentee hides real weaknesses fearing comp impact | Coaching stays superficial on safe topics |
| Forever-Open Engagement | No 90-day review or off-ramp defined | Awkward obligation lingers long after goals are met |

## Edge Cases
- **Cross-Org / External Confidentiality**: Mentee shares proprietary metrics, customer names, or unreleased roadmaps in external coaching sessions without anonymizing.
- **Underperformer vs. High-Potential Ambiguity**: Manager frames a formal PIP/performance gap softly as "optional mentorship," leaving the employee blindsided at review time.
- **Executive / Senior Peer Coaching**: Generic junior advice ("make a brag doc") insults senior leaders; needs live stakeholder simulation, board framing, and delegation audits.
- **Asymmetric Culture / Background**: Mentor assumes unstated organizational norms ("just speak up more") without diagnosing structural interruptions or power dynamics.

## Personas
- **Time-Poor Principal/VP Mentor**: Will happily commit for 12 weeks if agenda arrives 24h ahead with specific questions; ghosts vague requests immediately.
- **Passive Early-Career Mentee**: Waits politely for instructions; needs explicit ownership checklist and question templates.
- **Defensive Mid-Career Coachee**: Rationalizes every piece of feedback; needs concrete video/transcript or artifact-grounded debriefs.
- **HR / L&D Program Lead**: Audits program ROI, completion rates, and clear manager-vs-mentor confidentiality guardrails.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Assigning more than four active mentees to a single senior mentor pushes session prep past weekly capacity and degrades actionable critique into surface check-ins. Enforce a hard mentee-per-mentor cap and stagger onboarding cohorts quarterly.
- When mentees join calls expecting the mentor to invent discussion topics, sessions drift into generic career advice; send two specific decisions or blockers 24 hours ahead of every call.
- When a coaching cadence pauses for weeks due to travel or project spikes without capturing a written handoff snapshot, the next session burns time reconstructing prior decisions. End every session with a dated three-line summary covering open commitments, blockers, and the exact rollback point if a goal shifts.
- **Mentorship Calls Without Pre-Sent Decision Questions**: Joining a mentorship session without a pre-sent agenda wastes limited senior time on generic small talk. Send two specific decision questions and background context 24 hours before each meeting.
- **Mentorship Meetings Without Written Pre-Read Agendas**: Running recurring mentorship sessions without a brief mentee-submitted agenda turns check-ins into unstructured status chats that repeat surface topics. Require two concrete questions or blockers twenty-four hours beforehand and track action commitments in a shared running log.
- Have the mentee send two specific questions or one concrete artifact at least 24 hours before each mentorship call. Open-ended unstructured sessions waste senior mentor time on generic advice instead of actionable feedback.
- Opening a mentorship session with open-ended catch-up chatter wastes scarce advisor experience on platitudes instead of sharp situational judgment. Send one concrete decision dilemma, two considered options, and specific context questions twenty-four hours prior to each session.
