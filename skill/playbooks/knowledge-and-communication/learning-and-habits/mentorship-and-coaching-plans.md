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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Mentorship Sessions Running Without Pre-Sent Agenda**: When a mentee joins recurring mentorship calls with no pre-sent questions or specific artifact to review, sessions drift into vague advice and lose momentum; send 2 to 3 concrete questions 24 hours before each call.
- **Mentorship Relationship Unstructured Cadence Drift**: Establishing mentorship arrangements without explicit goal milestones or meeting cadences leads to relationship stagnation. Draft formal mentorship charters defining 90-day objectives and bi-weekly check-in agendas.
- **Mentorship Calls Without Pre-Sent Decision Questions**: Joining a mentorship session without a pre-sent agenda wastes limited senior time on generic small talk. Send two specific decision questions and background context 24 hours before each meeting.
- **Mentorship Meetings Without Written Pre-Read Agendas**: Running recurring mentorship sessions without a brief mentee-submitted agenda turns check-ins into unstructured status chats that repeat surface topics. Require two concrete questions or blockers twenty-four hours beforehand and track action commitments in a shared running log.
- **Mentorship Pairings Lacking Explicit Time-Boxed Charter**: Launching informal mentorship relationships without agreeing on duration, focus goal, and confidentiality expectations causes sessions to drift awkwardly without clear closure. Start with a six-month charter specifying one core learning objective and run a midpoint check to confirm mutual fit.
- Ending coaching sessions with broad verbal encouragement rather than one specific testable experiment between meetings leaves coachees nodding in agreement without changing daily behavior. Close every session with one concrete action due before the next check-in and review results first next time.
- When mentorship calls wrap without one concrete behavioral experiment to try before the next chat, conversations repeat the same themes; reserve the final three minutes to log one owner, action, and check-in date.
- When mentees treat coaching sessions as conceptual discussions with no live work application, old habits persist unchanged; pick one real upcoming meeting to practice the agreed phrasing and debrief next session.
- When mentees leave vague feedback like be more strategic unprobed, advice stays unactionable; ask for one recent example where the behavior worked or missed and one tweak to test next week.
- When mentees join calls expecting the mentor to invent discussion topics, sessions drift into generic career advice; send two specific decisions or blockers 24 hours ahead of every call.
- Finishing coaching sessions with verbal takeaways alone leads to repeating identical habits the following month; write one concrete experiment to try before the next call and open the follow-up reviewing its outcome.
- Set a default six-month mentorship cohort cadence with a friendly renewal-or-wrap check-in at the end of the term. Open-ended pairings quietly fizzle out in awkward calendar silence once initial goals pass.
- Seeking mentors purely by executive title overlooks that peers one step ahead often hold fresher tactical advice for immediate bottlenecks. Match mentorship pairs around the concrete transition you are navigating.
- Showing up to mentorship calls without a focused agenda and two concrete questions wastes half the hour on generic status updates; send a brief three-bullet pre-read one day prior stating decisions or blockers needing feedback.
- Opening a mentorship session with open-ended catch-up chatter wastes scarce advisor experience on platitudes instead of sharp situational judgment. Send one concrete decision dilemma, two considered options, and specific context questions twenty-four hours prior to each session.
- Have the mentee send two specific questions or one concrete artifact at least 24 hours before each mentorship call. Open-ended unstructured sessions waste senior mentor time on generic advice instead of actionable feedback.
- Starting recurring mentorship calls with no pre-submitted questions leaves both sides improvising generic updates. Require the mentee to send one specific challenge and desired outcome before each session.
- Scheduling indefinite recurring mentorship meetings with no renewal checkpoint turns useful sprints into awkward obligation calls. Time-box mentorship blocks to one quarter and renew intentionally.
- Closing coaching calls without logging the two concrete actions you committed to test leaves both sides rehashing the same abstract dilemma next month. Send a brief three-line recap within twenty-four hours and open the next session by reporting real outcomes from those experiments.
- Holding recurring mentorship meetings without requiring the mentee to send one concrete dilemma and draft options beforehand wastes scarce mentor time on generic career banter. Share a brief written prompt in advance to anchor every conversation around actionable decisions.
- Close every mentorship meeting with one concrete experiment the mentee will test before the next call and review the outcome first next session. Advice-only chats feel inspiring without changing real behavior.
- When mentorship programs pair people without a concrete outcome and timebox, sessions drift into unstructured small talk; define one measurable goal for a 90-day cycle and review progress at midpoint.
- Wrapping mentorship meetings purely in reflective advice without naming one small concrete experiment leaves progress frozen between calls. Commit to one testable action before logging off.

- When mentorship programs assign more than three active mentees to a single mentor without workload caps, preparation drops and sessions degrade into superficial check-ins. Enforce a hard cap of two active mentees per mentor per cycle and waitlist overflow until the next cohort intake.
- When a coaching cadence pauses for weeks due to travel or project spikes without capturing a written handoff snapshot, the next session burns time reconstructing prior decisions. End every session with a dated three-line summary covering open commitments, blockers, and the exact rollback point if a goal shifts.
- When program coordinators pair remote mentors and mentees solely by skill tags without checking timezone overlap, recurring cancellations stall the engagement within weeks. Require at least two shared core working hours per week before confirming any remote match.
- Assigning more than four active mentees to a single senior mentor pushes session prep past weekly capacity and degrades actionable critique into surface check-ins. Enforce a hard mentee-per-mentor cap and stagger onboarding cohorts quarterly.
