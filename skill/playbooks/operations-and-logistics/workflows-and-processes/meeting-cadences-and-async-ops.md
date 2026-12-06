---
id: operations-and-logistics/workflows-and-processes/meeting-cadences-and-async-ops
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [meetings, async, cadences, rfc, decisions]
---
# Domain Playbook: Meeting Cadences and Async Ops

*Covers: Operating rhythms (daily/weekly/quarterly), async RFCs, decision logs, cross-timezone collaboration, and meeting load audits.*

## Map
- **Purpose Classification:** Verify every recurring meeting declares one primary mode (`Decision`, `Alignment/Unblock`, or `Retro`)—pure `Status Update` meetings are candidates for async replacement.
- **Pre-Read & Async Gate:** Check that decision meetings require a written pre-read/options memo `>= 24 hours` ahead, with explicit default-cancellation if no agenda items are logged `T-4h`.
- **Timezone Equity & Coverage:** Map attendee timezones to ensure recurring slots do not force one region into perpetual 21:00–06:00 calls without rotation or async parity.
- **Decision Record & Action Binding:** Confirm every decision lands in a durable Decision Log (owner, date, rationale, reversibility) rather than dying in ephemeral meeting chat.
- **Cadence Hierarchy & Roll-Up:** Check that daily/weekly tactical syncs feed cleanly into monthly/quarterly reviews without duplicating reporting labor.

## Simulate
- **Maker-Time & Calendar Load Math:** Compute `Meeting Load % = Weekly Meeting Hours / 40` and `Max Uninterrupted Focus Block` per role. Flag if ICs exceed `25%` meeting load or have `< 2` uninterrupted 3-hour blocks per week, or if `Cost = Attendees * Hourly_Loaded_Rate * Hours` is disproportionate to the decision value.
- **Async Decision Timeout Test:** Trace an async RFC from post (`T=0`) through comment window (`48h`) to commit (`T+48h`): verify explicit quorum rules (who must approve vs. who is informed) and what "silence = consent" applies to vs. where explicit sign-off is mandatory.
- **Timezone Handoff Simulation:** Test a 3-region team (`UTC-8`, `UTC+1`, `UTC+8`) resolving a blocking spec question: verify async Q&A + recorded 3-minute Loom/video resolves it in `<= 24 hours` instead of waiting 4 days for a synchronous overlap slot.
- **Zombie-Meeting Audit:** Inspect the last 4 occurrences of each recurring meeting: if `>= 2` ended with zero recorded decisions or reused the same status script, trigger deprecation or async conversion.
- **Absence Continuity Check:** Simulate the meeting organizer being out sick for 1 week: verify backup chair, agenda doc link, and note-taker rotation keep cadence intact (or cleanly cancel).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Status theater meetings | 12 people take turns reading Jira tickets aloud | 12 person-hours burned weekly for data readable async in 3 minutes |
| Ambiguous async ownership | RFC thread gets 30 comments with no final summary | Contributors believe different options won; conflicting work begins |
| Perpetual timezone tax | Same APAC/EU engineers always take 22:00 calls | Severe burnout, attrition, and silent disengagement from non-HQ hubs |
| Zero-agenda recurring hold | Calendar invite exists "just in case" | People attend passively on mute while multitasking, eroding focus |
| Ephemeral chat decisions | Key trade-offs settled in Zoom chat or unarchived Slack | Newcomers and absent teammates re-litigate settled decisions weeks later |
| Fake-async endless threads | Urgent production blocker debated in comments for 5 days | No escalation rule to switch to a 15-minute live tie-breaker call |
| Unassigned action items | Notes say "We should update pricing page" | Everyone agrees, nobody executes, item reappears 3 meetings later |

## Edge Cases
- **Silent veto by non-response:** Critical stakeholder neither comments on async RFC nor objects until launch week, forcing late rework.
- **Pre-read ambush:** 10-page document dropped 10 minutes before the call; first 20 minutes spent reading in silence, leaving 10 minutes for a major decision.
- **Over-inviting ("FOMO CC"):** 14 people invited to a 3-person decision call "for visibility," turning crisp debate into performative grandstanding.
- **Meeting-free day breach:** "No-meeting Wednesday" slowly fills with "quick 15-min syncs" until focus blocks vanish entirely.
- **Tool sprawl:** Decisions live scattered across Slack threads, Google Docs comments, Notion pages, and Jira tickets with no single index.

## Personas
- **Deep-Work Engineer / Analyst:** Needs 3–4 hour uninterrupted blocks; tests meeting fragmentation, batching, and async status replacement.
- **Remote APAC Teammate (UTC+9):** Collaborates with US/EU hub; tests pre-read timing, recorded summaries, and equitable decision participation.
- **Over-Scheduled Team Lead:** Sits in 28 hours of calls/week; tests delegation, optional-attendee rules, and meeting-cost visibility.
- **New Joiner (Month 1):** Needs to understand why a policy exists; tests whether decision logs record *rationale* and *rejected alternatives*.
- **Fast-Moving Incident / Launch Owner:** Hits an urgent tie-breaker stalemate in an async thread; tests the escalation rule from async comment war to 15-minute live resolution.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Add a mandatory `Escalation Trigger` to every async RFC: if unresolved disagreement exceeds 2 comment rounds or 48 hours, the DRI schedules a 15-minute decision call with named deciders only.
- Enforce a `T-4h` agenda gate on recurring syncs: no logged decision items by `T-4h` triggers automatic cancellation.
