---
id: health-and-lifestyle/personal-ops/time-blocking-and-calendar-audits
pillar: health-and-lifestyle
subdomain: personal-ops
tags: [time-blocking, calendar, deep-work, planning-fallacy, buffers]
---
# Domain Playbook: Time Blocking & Calendar Audits

*Covers: Maker-vs-manager calendar architecture, planning-fallacy padding, context-switch penalties, slack-buffer protection, and recurring meeting pruning.*

## Map
Audit time-blocked calendars as finite scheduling-and-attention systems:
- **Maker vs. Manager Segregation**: Check whether deep cognitive blocks sit uninterrupted (>= 90–120 min) or get shredded into 30-minute meeting confetti.
- **Planning Fallacy & Buffer Allocation**: Verify estimates include ramp-up, file hunting, debugging, communication wrap-up, and bio breaks—not idealized best-case minutes.
- **Energy-to-Difficulty Alignment**: Match high-focus creative/analytical blocks to peak circadian alertness and low-friction admin/email batches to afternoon dips.
- **Slack & Overflow Capacity**: Audit how much unscheduled daily/weekly buffer absorbs urgent fire drills without toppling every downstream block.
- **Meeting & Commitment Hygiene**: Check whether recurring holds have clear agendas, expiration dates, and attendee necessity rather than passive calendar bloat.

## Simulate
Run quantitative fragmentation, utilization, and fire-drill checks across a representative week:
- **Calendar Utilization Ceiling**: Sum all scheduled meetings + blocked tasks across working hours (`Total_Blocked / Total_Work_Hours`). Flag calendars booked >75–80% solid; zero slack guarantees that a single 45-minute surprise breaks the entire week.
- **Fragmentation / Context-Switch Cost**: Count isolated 30-minute gaps between meetings; apply a 15–20 minute cognitive switching tax before and after deep work—verify how many *true* 90+ minute maker blocks actually exist.
- **1.5x Planning-Fallacy Test**: Multiply optimistic task estimates ("write deck: 60 min") by `1.4–1.5x` and re-sum the week; if critical deliverables overflow past Friday 5:00 PM, cut scope or drop low-value meetings immediately.
- **Urgent 2-Hour Interruption Drill**: Inject an unexpected 2-hour crisis on Wednesday morning—verify a pre-designated *overflow block* (e.g., Thursday/Friday afternoon flex slot) catches displaced tasks without touching evening sleep or family hours.
- **Recurring Meeting Audit**: Sum hours spent in recurring meetings lacking a written agenda or decision owner; reclaim or convert >= 20% to async updates.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Wall-to-Wall Color-Coded Fantasy | 100% of 8 AM–6 PM packed in 30-min blocks | First 15-min overrun causes a cascading domino collapse all afternoon |
| Swiss-Cheese Maker Calendar | Four 30-minute gaps between 5 scattered Zooms | Zero deep work finishes; user ends up working 8–11 PM to catch up |
| Zero-Buffer Meeting Links | Open Calendly slots every 30 min with 0 transition | No notes, no bathroom break, no water, and chronic meeting lateness |
| Best-Case Estimation | Blocking 45 min for tasks that historically take 2h | Constant late-day guilt and chronic weekend spillover |
| Zombie Recurring Invites | Weekly 60-min status syncs from 2023 still running | Eats 6 hours/week indefinitely with zero active decisions |
| Inbox-Reactive Morning | Opening Slack/email at 8:30 AM before deep block | Reactive fires hijack peak cognitive morning hours every day |

## Edge Cases
- **Cross-Time-Zone Teams**: Distributed teams spanning 8+ hours naturally compress synchronous overlap into 2–3 hours; protect the remaining non-overlap window strictly for deep maker work instead of drifting into 10 PM calls.
- **High-Interruption Support / Ops Roles**: Pure 4-hour deep-work blocks fail when real-time SLA triage is part of the job; rotate explicit "on-duty triage" windows vs. protected focus windows across teammates.
- **Fake "Focus Time" Calendar Blocks**: Blocking "Focus" from 10–12 on a shared calendar while keeping Slack notifications audible still yields zero deep output—pair blocks with DND status and closed tabs.
- **Caregiver / Commute Hard Stops**: Hard 5:15 PM daycare/train cutoffs mean late-afternoon buffers must sit *before* 4:30 PM so a 4:00 PM meeting overrun does not trigger pickup panic.

## Personas
- **100%-Packed Tetris Planner**: Schedules every 15-minute slot from 6:00 AM to 10:00 PM with zero white space.
- **Meeting-Shredded Tech Lead**: Has 22 hours of scattered 30-min meetings leaving zero 2-hour coding blocks.
- **Optimistic Estimator**: Schedules 3 major deliverables in 4 hours and consistently finishes only 1.
- **Calendly Open-Door Victim**: Lets external callers book arbitrary 15-min slots across prime morning focus hours.
- **Late-Day Hard-Stop Parent**: Keeps getting trapped in 4:30 PM meetings that run to 5:20 PM during school pickup.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Daily 20% Flex / Overflow Block**: Reserving one 60–90 minute "Catch-Up / Overflow" block every afternoon prevents morning surprises from invading evening sleep and personal commitments.
- **Time-Block Tasks Like Flights, Not Wishes**: Every calendar block should specify the *exact concrete output* ("Draft Q3 spec sections 1–3") rather than vague labels ("Work on project"), making overrun visible within 30 minutes.
