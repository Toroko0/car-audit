---
id: operations-and-logistics/workflows-and-processes/shift-handovers-and-on-call-operations
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [shift-handover, on-call, rotation, fatigue, incident-transfer]
file_types: ["*.md", "*.yaml", "*.yml", "*.csv", "*on-call*", "*shift*", "*handover*", "*rota*"]
---

# Domain Playbook: Shift Handovers & On-Call Operations

*Covers: Rotating and follow-the-sun shift handovers, structured handover logs, explicit incident-ownership transfer, fatigue and minimum-rest caps, alert-routing shadow tests, escalation tree freshness, and post-shift debriefs.*

## Map
- **Scope Boundary**: Operational shift-handover and on-call roster design audit only—never substitutes for jurisdiction-specific labor-law compliance, aviation/medical regulatory fatigue rules, or licensed occupational safety sign-off.
- **Handover Protocol & Template**: Fixed overlap window, standardized status packet (active alerts, deferred risks, pending changes, blocked dependencies), verbal read-back for critical items, and explicit acknowledgment sign-off.
- **Rotation & Fatigue Guardrails**: Minimum uninterrupted rest between shifts, cap on consecutive high-load/night shifts, max weekly alert interruptions, primary/secondary pairing, and protected recovery time after major incidents.
- **Alert Routing & Escalation Hygiene**: Tested paging paths, timezone/DST-safe calendar scheduling, dead-contact pruning, escalation timeout ladders, and separate channels for informational noise vs. page-worthy outages.
- **Continuity & Knowledge Capture**: Outgoing-shift wrap time before clock-out, linked live incident docs (not tribal Slack threads), and post-shift action items routed to backlog with owners.

## Simulate
1. **Unacknowledged Hot-Potato Incident Transfer**:
   - Outgoing engineer posts a brief chat summary 2 minutes before shift end and logs off while the incoming engineer assumes monitoring starts after morning standup. A degraded service worsens silently for 45 minutes with zero active owner.
2. **DST / Timezone Swap Coverage Gap**:
   - A follow-the-sun rotation mixes two regions whose daylight-saving switches fall on different Sundays. For two weeks a year, an unstaffed 1-hour gap opens between APAC handoff and EMEA pickup with no pager coverage.
3. **Alert Fatigue & Stale Escalation Contact**:
   - Page volume climbs to 15+ noisy alerts per night, causing responders to silence or rubber-stamp acks. When a real outage fires, the secondary escalation points to a departed employee's deactivated phone number.
4. **Consecutive Double-Shift / Post-Incident Exhaustion**:
   - The primary responder handles a 4-hour overnight outage and is still expected to lead the next morning's risky production change or plant startup. Cognitive fatigue turns a routine checklist step into a secondary incident.

## Line-Level & Implementation Checks
- **Explicit Ownership Transfer**: Confirm every shift handover requires an explicit two-party acknowledgment (`outgoing sign-off` + `incoming accept`) before the outgoing responder is allowed to drop off pager.
- **Rotation Schedule & Rest Constraints**: Verify rosters are stored in canonical `UTC` / IANA timezones, forbid back-to-back clopening/double shifts, and include a scheduled swap/relief policy for unplanned illness.
- **Escalation & Contact Verification**: Confirm every primary, secondary, and manager escalation target has passed a live test page within the last quarter and automatically flags deactivated accounts.
- **Signal-to-Noise Budget**: Check that non-actionable alerts are demoted to ticket/digest queues so on-call wakeups stay strictly reserved for urgent user- or safety-impacting events.

## Verification Commands
```bash
# Scan on-call/handover docs for placeholder contacts, missing backups, or unowned escalations
rg -ni "(TBD|TODO|ask steve|ask john|placeholder|unassigned|no backup)" *on-call* *shift* *handover* *rota* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Chat-only fire-and-forget handovers** | Outgoing posts note and logs off unacknowledged | Active incidents fall between shifts with zero accountable owner |
| **Stale escalation contact lists** | Departed staff remain on secondary/manager rung | Paging ladder dead-ends silently during real off-hours emergencies |
| **Mixed local-clock shift schedules** | Teams track handoffs without canonical timezone | 1-hour blind coverage gaps appear twice yearly during DST shifts |
| **No post-incident recovery rule** | Responders work full day shift after night outage | Fatigue drives avoidable mistakes during follow-up changes/remediations |
| **Noisy non-actionable paging** | Alerts fire with no clear playbook or user impact | Responders silence pagers or miss real critical spikes inside spam |
| **No protected handover overlap** | Shift A ends at 09:00, Shift B starts at 09:00 | Zero time for live context transfer, Q&A, or verifying open states |

## Edge Cases
- **Silent Pager / Override-App Permission Revocation**: OS updates or battery-saver modes silently revoke Do-Not-Disturb bypass permissions on responders' phones, letting critical overnight pages ring silently until escalation times out.
- **Single-Region Holiday Clustering**: A secondary escalation pool made solely of teammates in the same country leaves holiday weekends effectively unstaffed unless cross-region or vendor backfill is scheduled ahead.
- **Verbal-Only Deferred Maintenance Warnings**: Outgoing operators verbally mention a flaky valve or hot disk without writing it into the structured handover log; the note vanishes after one subsequent shift hop.
- **Shadow / Onboarding Responder Alone on Night Shift**: Scheduling a newly onboarded responder on solo overnight coverage before shadowing a live incident extends triage time and creates preventable escalation panic.

## Personas
- **Incoming Shift / On-Call Lead**: Needs a concise, verified handover packet naming every active risk, open ticket, pending change window, and clear owner before accepting pager.
- **Operations / SRE Manager**: Needs fatigue metrics, alert-noise trends, verified escalation contact health, and documented DST-safe rotation coverage.
- **Incident Commander**: Needs rapid, accurate context from the prior shift without digging through scattered chat messages during an escalating event.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When shift rotations define start and end times in local wall-clock hours across regions with different daylight-saving switch dates, unstaffed coverage gaps open silently twice a year; store all shift schedules in UTC or explicit IANA zones and test overlap at DST boundaries.
- When responders finish overnight emergency incidents without automatic next-day relief or secondary backfill, fatigue errors trigger secondary outages during morning changes; enforce minimum uninterrupted rest hours and defer non-urgent changes after major wakeups.
- When handover templates rely on free-form chat dumps with no mandatory two-party acknowledgment, incoming leads miss deferred anomalies and open alarms; schedule a fixed 15-minute overlap window requiring explicit accept before the outgoing responder leaves rotation.
- When OS updates or battery-saver modes silently revoke Do-Not-Disturb bypass permissions on responders' paging apps, critical overnight alerts ring muted until escalation expires; run scheduled monthly live-sound test pages on every primary and secondary device.
- When secondary escalation pools cluster entirely inside one country or holiday calendar, major regional holiday weekends leave rotations effectively unstaffed; distribute backup coverage across separate calendars or contract explicit vendor holiday backfill ahead of time.
- When silent background services, failed cron batches, or queued maintenance overrides are handed off verbally instead of logged with explicit expiry timestamps and owner IDs, follow-on shifts leave degraded systems silenced for days; record every temporary suppression in the shared handover register with an automatic re-alert timer.
