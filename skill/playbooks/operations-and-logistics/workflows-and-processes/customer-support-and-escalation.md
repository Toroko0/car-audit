---
id: operations-and-logistics/workflows-and-processes/customer-support-and-escalation
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [support, triage, escalation, sla, ticketing]
file_types: ["*.yaml", "*.yml", "*.json", "*support*", "*escalation*", "*sla*", "*triage*"]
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

## Line-Level & Implementation Checks
- **Severity Anchor Precision**: Verify P1–P4 definitions specify objective impact criteria (affected tenant count, data loss, checkout/auth down) with explicit first-response and update-cadence SLAs in minutes/hours.
- **Tier-1-to-Engineering Packet Validation**: Confirm escalation templates enforce required fields (`tenant_id`, `timestamp_utc`, `repro_steps`, `expected_vs_actual`) and preserve single-owner customer-comms accountability.
- **SLA Clock Pause & 24/7 Coverage**: Audit SLA rule configs for `waiting_on_customer` pause/resume states, breach-warning thresholds (`50%`, `80%`), and P1 24/7 holiday/weekend routing.
- **Refund & PII Verification Gate**: Check refund/credit authority tables for per-role dollar caps and mandatory identity verification (2FA/last-4/registered email) before PII disclosure or account-email/MFA changes.
- **Legal / Regulatory Keyword Routing**: Verify macros and triage rules auto-route keywords (`chargeback`, `GDPR`, `subpoena`, `counsel`) to Legal/Trust instead of standard Tier-1 troubleshooting.
- **Auto-Close Grace Window**: Confirm automated deflection or pending-reply rules enforce `>= 72h` grace window and never mark tickets `solved` on first agent reply without confirmation.

## Verification Commands
```bash
# Scan support triage, escalation, and SLA configs for missing thresholds or TBD/TODOs
rg -ni "TBD|TODO|FIXME|placeholder|unlimited" *support* *escalation* *sla* *triage* *.md *.yaml *.yml *.json 2>/dev/null || true

# Validate JSON/YAML support routing or SLA config syntax
python3 -c "import glob, json; [json.load(open(f)) for f in glob.glob('*support*.json') + glob.glob('*escalation*.json') + glob.glob('*sla*.json')]"
python3 -c "import glob, yaml; [yaml.safe_load(open(f)) for f in glob.glob('*support*.y*ml') + glob.glob('*escalation*.y*ml') + glob.glob('*sla*.y*ml')]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Escalations to Engineering must require a minimum 4-field packet (`tenant_id`, `timestamp_utc`, `repro_steps`, `expected_vs_actual`) enforced by form validation, not free text.
- Never transfer customer-communication ownership when transferring technical investigation; the support owner keeps the update cadence SLA until resolution.
- **Customer Support SLA Timer Timezone Business Hours Gap**: When tracking customer support ticket response time SLAs, calculating resolution time without accounting for regional business hours and holiday calendars falsely flags compliant off-hour tickets as SLA breaches; calculate SLA timers using customer-specific working-hour calendars.
- **Ticket Escalation Ping-Pong Without Diagnostic Bundle**: Escalating support tickets from Tier 1 to Tier 2 without a mandatory reproduction checklist causes tickets to bounce back for basic details while SLA timers expire. Require a structured diagnostic bundle before handoff.
- **Tier-2 Support Escalation Missing Reproduction Context**: When front-line support escalates tickets to engineering without tenant ID, timestamps, and minimal reproduction steps, engineers bounce tickets back and SLA timers breach; enforce a mandatory structured escalation template.
- **Escalation Matrix Missing Backup Owner During PTO**: Routing high-severity customer escalations to a named individual instead of a staffed rotation queue leaves urgent tickets stalled silently whenever the assignee is out of office or offline. Route escalations to team-owned queues with automatic SLA-based re-escalation to a backup tier.
- **Support Escalation Lacking Customer-Facing Status Update Cadence**: Keeping escalated tickets silent while engineering investigates deep root causes drives anxious duplicate follow-ups that congest support queues further. Commit to a predictable update cadence such as every four hours even when the only news is current investigation status.
- Answering the same top five how-to tickets manually with canned macros without feeding root causes back into product UX or help docs perpetuates needless support volume indefinitely. Review top macro tags monthly and ship permanent documentation or UI fixes for recurring confusion.
- Sending cheerful template macros unchanged during billing double-charges or outage apologies alienates frustrated customers; personalize the opening line acknowledging exact impact before pasting standard resolution steps.
- Waiting until hundreds of users open duplicate tickets during a live degradation wastes support time on repetitive replies; publish a concise known-issue banner at the top of the help widget as soon as impact is confirmed.
- Require front-line support escalations to attach a concise template containing customer ID, exact steps tried, expected versus actual behavior, and timestamped logs. Bare forwarded threads force tier-two engineers to re-interview frustrated users from scratch.
- Forwarding vague customer bug tickets from tier-one support directly to engineering without timestamps, account IDs, or exact error screenshots creates ping-pong delays across teams. Require a concise escalation template before routing tickets upward.
- Escalating tickets to engineering without structured reproduction steps, account IDs, and timestamps forces back-and-forth pings that double resolution time; require a minimal escalation template before a ticket moves from tier-one to engineering.
- Forwarding vague customer complaints directly from tier-one support to engineering without exact account IDs, timestamps, or reproduction steps triggers repeated back-and-forth delays. Enforce a lightweight escalation checklist capturing environment, observed behavior, and expected result before ticket handoff.
- Escalating customer issues to engineering without tenant ID, timestamp, and exact steps stalls root-cause debugging. Enforce a minimal structured intake template prior to tier-two handoff.
- Tag escalated support tickets explicitly by severity tier (single user, workaround available, or total outage) before routing into engineering queues. Untriaged urgency labels bury critical outages behind noisy minor bugs.
- Handing escalated tickets to specialists with no crisp internal summary forces frustrated buyers to repeat identical steps across agents. Require a short what-was-tried note on every tier handoff.
- Updating help-center articles without checking canned support macros referencing old slugs sends users broken links during active outages. Audit linked macros whenever retiring or renaming docs.
- Require agents to verify the customer's exact error message and prior steps taken before inserting canned support macros. Sending generic pasted instructions that repeat steps the customer already completed escalates frustration immediately.
- Sending raw unmodified canned replies that ignore the customer's stated context or repeat questions they already answered spikes frustration and re-open rates. Keep macros modular as editable starting snippets requiring one tailored opening sentence addressing the exact user issue.
- Updating refund windows, billing policies, or SLA terms without auditing linked helpdesk macros causes agents to dispatch outdated written commitments to customers. Tag policy-dependent macros with a review date and include macro updates in every policy launch checklist.
- When agents paste templated responses with missing merge fields, customers receive raw bracket tokens that signal careless automation; block sending if unreplaced placeholder markers remain in draft text.
- Allowing self-reported urgency tags to trigger paging alerts directly floods responders with minor issues and causes alert fatigue. Define objective impact criteria before paging on-call engineers.
- When follow-the-sun support teams transfer active incidents without logging ruled-out hypotheses, the next region wastes an hour repeating identical tests; require a brief three-line handoff summary at shift change.
- When ticket SLA timers do not pause in waiting-for-customer states, slow customer replies create false breaches and pressure agents to close early; configure explicit pause rules for external wait states.
- When support tiers reassign tickets without logging diagnostic findings and a clear next question, issues bounce back and forth while SLA clocks expire; require a concise handover summary before every transfer.
- When ticket systems allow unrestricted free-text tagging, similar issues fragment across synonyms like bug, defect, and error and skew monthly analytics; lock tags to a curated dropdown reviewed quarterly.
- When a regional outage triggers thousands of inbound tickets simultaneously, dispatching individual automated replies without rate throttling exhausts outbound mail quotas and delays urgent security notices. Route mass incidents to a single consolidated status banner and pause non-critical automated ticket acknowledgments.
