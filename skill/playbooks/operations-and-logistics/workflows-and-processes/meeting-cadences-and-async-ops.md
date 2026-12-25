---
id: operations-and-logistics/workflows-and-processes/meeting-cadences-and-async-ops
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [meetings, async, cadences, rfc, decisions]
file_types: ["*rfc*", "*decision*", "*agenda*", "*cadence*"]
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

## Line-Level & Implementation Checks
- **Meeting Mode & Pre-Read Gate**: Verify every recurring invite declares one mode (`Decision`, `Alignment/Unblock`, or `Retro`), requires pre-reads `>= 24h` ahead, and enforces `T-4h` auto-cancel if no agenda items exist.
- **Async RFC Quorum & Escalation Trigger**: Check every async RFC template for explicit decider/approver list, comment deadline (`48h`), "silence = consent" scope, and `2-round / 48h` escalation to a 15-min live tie-breaker.
- **Durable Decision Log Fields**: Confirm every decision record includes `date`, `DRI`, `decision`, `rationale`, `rejected_alternatives`, and `reversibility` (never left in ephemeral chat).
- **Action-Item Owner & Due Date**: Audit meeting notes so every action item binds a single Role owner and ISO due date (flagging "we should..." statements).
- **Timezone Equity & Backup Chair**: Verify recurring cross-region cadences rotate late-night slots or provide async parity, and list a backup chair + note-taker rotation.
- **Maker-Time & Zombie Threshold**: Flag IC roles with `> 25%` weekly meeting load or recurring syncs with `>= 2` of the last 4 sessions producing zero decisions.

## Verification Commands
```bash
# Scan RFCs, decision logs, and meeting agendas for unassigned actions or missing escalation triggers
rg -ni "TBD|TODO|we should|someone should|unassigned" *rfc* *decision* *agenda* *cadence* *.md 2>/dev/null || true

# Validate decision-log CSVs for missing dri, date, or rationale fields
python3 -c "import glob, csv; [print(f, i) for f in glob.glob('*decision*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not all(r.get(k) for k in ('date', 'dri', 'decision', 'rationale'))]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Add a mandatory `Escalation Trigger` to every async RFC: if unresolved disagreement exceeds 2 comment rounds or 48 hours, the DRI schedules a 15-minute decision call with named deciders only.
- Enforce a `T-4h` agenda gate on recurring syncs: no logged decision items by `T-4h` triggers automatic cancellation.
- **Async Operations Relying on Ephemeral Chat Threads for Decisions**: Making final policy or architecture choices inside fast-moving chat channels buries rationale beneath unrelated messages and forces new hires to re-litigate settled questions. Record every durable decision in a searchable written log linking back to the discussion thread.
- **Recurring Sync Meetings Kept Alive Without Decision Agendas**: Preserving recurring status meetings by default after projects stabilize consumes deep-work hours reading aloud updates that belong in async written digests. Require a pre-read agenda twenty-four hours ahead, cancel automatically when empty, and audit recurring invites quarterly to prune low-value slots.
- **Synchronous Status Meetings Across Time Zones**: Holding daily synchronous status-readout meetings across distributed time zones wastes deep-work hours and penalizes off-timezone teammates. Replace status updates with structured async written check-ins and reserve live meetings for active decisions.
- **Decision Meeting Held Without Async Pre-Read Memo**: When a recurring sync spends the first half reading status updates aloud without a pre-circulated written memo, decisions get deferred to next week; require a 24-hour async pre-read or cancel the live call.
- Requiring distributed teams to post daily lists of micro-tasks turns async check-ins into performative noise that teammates stop reading quickly. Ask specifically for progress toward active milestones, open blockers needing help, and upcoming decisions requiring input.
- Opening asynchronous team feedback threads without a firm closing hour lets unresolved debates stall sprints waiting on absent reviewers. Attach an explicit deadline and default decision rule.
- When scope or schedule decisions occur exclusively inside private direct messages, other contributors keep executing outdated plans; post a brief two-line summary of every agreed decision in the shared project channel.
- Posting open-ended proposal threads in asynchronous channels without a stated decision owner and response cutoff causes discussions to linger indefinitely without resolution; attach a clear deadline and default action to every async request.
- Encouraging async-first chat without defining an explicit break-glass channel for urgent outages delays incident response when teammates mute notifications; publish one clearly designated paging route reserved strictly for time-critical emergencies.
- Publish explicit response-time norms separating urgent incident channels from normal asynchronous threads so distributed teammates protect uninterrupted focus blocks. Treating every ping as urgent burns out remote teams with constant context switching.
- When written status updates bury risks inside long chronological paragraphs, managers miss stalls until launch week; lead every async update with a structured status tag and a dedicated blockers line.
- Posting open-ended architectural questions in chat expecting unanimous consensus leaves proposals parked for weeks while delivery stalls. State a clear decision owner, concrete options, and a soft comment deadline after which the default proposal proceeds automatically.
- Opening architectural or policy debates inside asynchronous chat channels without declaring a single decider and final comment cutoff lets discussions stall indefinitely or splinter across side threads. Post the decision owner, deadline, and default path in the opening message.
- Letting long asynchronous chat discussions conclude without a crisp pinned decision message causes teammates in later timezones to act on superseded proposals. Post a one-line outcome linking any updated doc.
- Anchoring weekly all-hands or syncs solely to headquarters daytime forces remote regions into repeated late-night attendance and disengagement. Rotate meeting hours equitably or shift updates to recorded async notes.
- When meetings adjourn with vague phrases like someone will follow up, tasks drop silently between attendees; spend the final two minutes writing one single owner and due date beside every agreed action item.
- Keeping weekly status meetings on the calendar after initial project kickoff without a written pre-read or decision agenda consumes team focus on verbal updates better shared asynchronously. Require explicit decision topics for every live call or cancel it by default.
- Move routine status updates into asynchronous written bullets shared before the meeting and cancel live calls that have zero open decisions or blockers. Agenda-free recurring syncs consume deep-work calendars without producing decisions.
- Record every meeting action item with a single named owner and target date rather than passive group assignments like team will check. Unassigned follow-ups vanish cleanly between weekly syncs.
- When recurring meetings run automatically without a populated agenda or decision list, teams spend synchronous hours reciting status; cancel any standing meeting whose agenda is still empty two hours prior.
- Trim stale recurring agenda items and outdated metric blocks during quarterly team retrospectives so live syncs stay sharply focused on active bottlenecks. Zombie agenda slides waste time every single week.
- When small recurring meetings sit isolated in the middle of peak focus hours, the entire morning fragments into unusable 25-minute slivers; cluster standing team syncs adjacently or protect one daily no-meeting block.
- Holding standing weekly meetings with no pre-filled agenda or explicit decision items consumes team focus hours reading updates aloud that belong in async notes. Require written pre-read bullets ahead of time and cancel any recurring instance with zero open discussion or decision items.
- Running weekly status syncs automatically even when no decision agenda is posted erodes focus time across the team. Require a populated agenda 24 hours ahead or auto-cancel to async notes.
- Starting recurring team syncs with no pre-assigned scribe leaves key tradeoffs unrecorded whenever discussion turns lively. Rotate a named note-taker slot visibly on the recurring agenda header.
- When optional attendees accumulate on a standing weekly sync until membership exceeds ten participants, discussions stall and turn into passive broadcasting. Cap decision-making syncs at a small core roster and publish concise written notes to broader stakeholders asynchronously.
