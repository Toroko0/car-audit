---
id: operations-and-logistics/workflows-and-processes/customer-support-and-escalation
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [support, triage, escalation, sla, ticketing]
---
# Domain Playbook: Customer Support and Escalation

*Covers: Multi-tier support triage, SLA timers, bug-to-engineering escalation, refund/credit authority, and customer comms loops.*

## Map
- **Intake & Severity Matrix:** Verify clear P1–P4 definitions anchored to customer impact (outage/data loss vs. cosmetic) rather than customer tone or subscription tier alone.
- **Tier 1-2-3 Boundaries:** Check exact diagnostic checklist Tier 1 must complete before escalating, and what Tier 2/Engineering owes back (ETA, workaround, root cause).
- **Authority & Guardrails:** Map refund, SLA credit, and account-override limits per role so frontline agents resolve 80%+ routine issues without manager bottlenecks.
- **SLA Clock Pause & Breach Rules:** Confirm when SLA timers start, pause (`waiting_on_customer`), resume, and trigger automated breach warnings.
- **Closure & Feedback Loop:** Ensure engineering bug fixes automatically reopen or notify linked support tickets before marking customer threads solved.

## Simulate
- **Queue Staffing & Concurrency Math:** Compute `Required Agents = (Hourly Ticket Arrival * Avg Handle Time_hrs) / (Occupancy_0.75 * 1_hr)`. Flag if peak arrival exceeds staffed capacity by > 20% or if P1 first-response SLA (< 15 min) lacks dedicated on-call coverage.
- **Escalation Ping-Pong Trace:** Walk an ambiguous bug (could be billing config or backend race) from Tier 1 -> Tier 2 -> Engineering -> Customer. Verify a single ticket owner stays accountable for customer updates every `N` hours even while engineering investigates.
- **Refund & Fraud Threshold Test:** Simulate a $1,200 chargeback threat, a duplicate charge, and a social-engineering account takeover request. Verify identity verification (2FA/last-4/email match) precedes any PII disclosure or credit.
- **Macro & Auto-Responder Audit:** Test automated deflection replies against an angry multi-issue message; verify macros never close a ticket as "solved" without explicit customer confirmation or a 72h pending-auto-close grace window.
- **Outage Surge Simulation:** Inject `5x` normal ticket volume during a 2-hour outage: verify status-page deflection banner, bulk-tagging, and one-to-many incident update macro work without manual per-ticket typing.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Hot-potato escalation | Tier 1 forwards raw user message with zero repro/logs | Engineering rejects ticket back to Tier 1; customer waits days for basic triage |
| Orphaned engineering handoff | Ticket marked "On Hold - Eng" and forgotten | Bug ships or closes as "Won't Fix" while customer never receives an update |
| Severity inflation | VIP or loud users always tagged P1 | Real production outages drown in false-urgent noise; team burns out |
| Zero verification on PII/refunds | Agent resets email/MFA from an unverified thread | Social engineering leads directly to account takeover or unauthorized payouts |
| Premature Solved status | Ticket auto-solves on agent reply | Unresolved customers get annoyed by CSAT surveys and open duplicate tickets |
| Uncapped Tier 1 approvals | Every $15 credit needs manager Slack approval | Simple goodwill saves stall 48h, turning minor friction into churn |
| Duplicate ticket silos | Same outage triggers 400 unlinked individual tickets | Agents duplicate diagnostics and send conflicting workarounds |

## Edge Cases
- **Silent VIP churn risk:** Enterprise customer opens 12 small P3 tickets in 10 days without ever triggering a P1 alert.
- **Multi-channel collision:** Same user emails support, opens live chat, and posts in community forum simultaneously, receiving conflicting answers.
- **Legal/regulatory threat keyword:** User mentions chargeback, GDPR erasure, or counsel; frontline agent continues standard troubleshooting instead of routing to Legal/Trust.
- **Weekend / holiday SLA blind spot:** Business-hours SLA config stops alerting during a regional holiday while global users experience an outage.
- **Bug fixed, workaround broken:** Engineering deploys a hotfix that breaks the temporary workaround documented in support macros.

## Personas
- **Panicked Enterprise Admin:** Experiencing a live payroll or checkout block; needs fast P1 acknowledgment, clear workaround, and predictable update cadence.
- **Tier-1 Generalist (Week 2):** Relies strictly on decision trees; exposes missing repro templates and unclear refund authority limits.
- **Impatient On-Call Engineer:** Rejects any escalation missing tenant ID, timestamp, and payload; tests mandatory escalation packet fields.
- **Social Engineer:** Requests account email change claiming lost phone; tests identity verification gates.
- **Angry Repeat-Ticket User:** Replied 4 times on a split thread; tests duplicate-thread merging and SLA clock fairness.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Escalations to Engineering must require a minimum 4-field packet (`tenant_id`, `timestamp_utc`, `repro_steps`, `expected_vs_actual`) enforced by form validation, not free text.
- Never transfer customer-communication ownership when transferring technical investigation; the support owner keeps the update cadence SLA until resolution.
