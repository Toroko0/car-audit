---
id: operations-and-logistics/workflows-and-processes/sops-and-approval-chains
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [sop, approvals, handoffs, sla, bottleneck]
file_types: ["*.yaml", "*.yml", "*sop*", "*approval*", "*raci*"]
---
# Domain Playbook: SOPs and Approval Chains

*Covers: Standard operating procedures, multi-step sign-off flows, RACI ownership, exception handling, and operational handoff chains.*

## Map
- **Scope & Trigger Boundary:** Verify exact entry trigger, required input schema, and explicit exclusion criteria so out-of-scope requests route elsewhere before entering the queue.
- **Role & Authority Separation:** Check that every step names a single Role (not a person's first name), an escalation delegate, and a backup pool for out-of-office coverage.
- **Touch vs. Queue Time Ledger:** Separate active work minutes from waiting/approval minutes across every hop to expose hidden cycle-time inflation.
- **Exception & Rework Loops:** Map rejection paths, urgent fast-tracks, and maximum retry/bounce counts so tickets cannot ping-pong indefinitely between two teams.
- **Exit Criteria & Outcome Metrics:** Confirm completion is verified by a tangible artifact or state change rather than "step marked done."

## Simulate
- **3-Case Walkthrough:** Trace (1) Standard happy-path item, (2) Messy incomplete submission (missing attachment, wrong currency, duplicate ID), and (3) Urgent Friday-afternoon exception. Every step must specify who acts, what tool records it, and the fallback if an approver is offline > 4 hours.
- **Cycle-Time & Queue Math:** Compute `Total Cycle Time = Sum(Touch Time) + Sum(Queue Time)`. Flag any SOP where `Queue Time / Total Cycle Time > 0.70` or where a low-risk action (< $500 or reversible) requires > 2 sequential approvers.
- **10x Volume Stress Test:** Multiply weekly intake by `10x`: identify which manual copy-paste step, single-reviewer gate, or shared spreadsheet saturates first (e.g., 15 min manual check * 200 items/wk = 50 hrs/wk > 1 FTE).
- **Approval SLA Clock Check:** Verify every approval step defines `Target SLA` (e.g., 4h), `Reminder Trigger` (e.g., 50% SLA), and `Auto-Escalate / Delegate` (e.g., 100% SLA) plus whether silence means `reject` or `delegate` (never silent auto-approve for high-risk actions).
- **Mid-Flight Handoff Drill:** Take an item paused at 60% completion and hand it to a cold operator using only the SOP and ticket log; verify zero tribal-knowledge questions are needed to finish it.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Named-person dependency | SOP says "Slack Alex for sign-off" | Process freezes completely when Alex is on PTO or changes roles |
| Serial rubber-stamp chain | 4+ sequential approvers for routine requests | Queue time explodes while reviewers assume prior approvers checked details |
| Happy-path-only steps | No branch for missing fields or invalid inputs | Operators invent ad-hoc workarounds, breaking audit trails and downstream data |
| Infinite rework ping-pong | "Return to requester" with no bounce limit | Tickets cycle between ops and requester for weeks without escalation |
| Activity-only KPIs | Tracking "tickets touched" instead of FCR/cycle time | Team closes or splits tickets prematurely to game throughput metrics |
| Unbounded emergency bypass | "Urgent" flag skips all logging and post-check | Every requester marks items urgent; unreviewed defects hit production |
| Orphaned baton handoff | Step ends with "notify Team B" without ticket ownership transfer | Both teams assume the other owns next action; item drops silently |

## Edge Cases
- **Split-brain authority:** Two approvers hold veto power without a tie-breaker rule when deadlines collide.
- **Timezone gap across shifts:** Handoff occurs at end of EMEA shift to US team before context notes or blockers are logged.
- **Retroactive emergency approval:** Fast-track bypasses pre-approval during an outage, but lacks a mandatory 24-hour post-hoc sign-off audit.
- **Circular dependency:** Step 3 requires an ID generated in Step 5 before Step 3's form will submit.
- **Zero-volume decay:** Annual or quarterly SOPs whose tool UI, permissions, or Slack channels silently break between runs.

## Personas
- **New Hire (Day 3):** Follows every instruction literally; exposes unexplained acronyms, missing links, and undocumented permission prerequisites.
- **Overloaded Approver:** Reviews 40 requests in 10 minutes; tests whether critical risk fields are surfaced at the top vs. buried in attachments.
- **Hostile / Impatient Requester:** Submits partial data and marks everything P1 urgent; tests validation gates and fast-track abuse controls.
- **Coverage Delegate (OOO Backup):** Steps in mid-flight with zero prior context; tests whether current state and next owner are self-evident.
- **Compliance Auditor:** Samples 10 closed runs 6 months later; tests whether approval timestamps, rationales, and exceptions are immutably linked.

## Line-Level & Implementation Checks
- **Role-Based Ownership & OOO Fallback**: Verify every SOP step names a Role (never a person's first name), an escalation delegate, and a backup pool for `> 4h` OOO gaps.
- **Pre-Flight Schema & Entry/Exit Criteria**: Confirm step 1 validates required input fields before entering approval queues, and the final step records a tangible exit artifact/state change.
- **Touch vs. Queue Time & Serial Gate Cap**: Audit step timings for `Queue Time / Total Cycle Time <= 0.70` and flag low-risk/reversible actions (`< $500`) with `> 2` sequential approvers.
- **Approval SLA & Silence Rule**: Verify every approval gate defines `Target SLA`, `50%` reminder trigger, `100%` auto-escalation, and explicit silence behavior (`reject` or `delegate`, never silent auto-approve on high risk).
- **Bounce Limit & Exception Audit**: Confirm rejection/rework loops cap at `bounce_count >= 2` before human-lead escalation, and emergency bypasses require a `24h` post-hoc sign-off audit.
- **Step Ordering & Circular-ID Check**: Trace step dependencies to ensure no step requires an ID or artifact generated in a later step.

## Verification Commands
```bash
# Scan SOPs and RACI docs for named-person dependencies or ambiguous placeholders
rg -ni "TBD|TODO|Slack [A-Z][a-z]+|ask [A-Z][a-z]+|auto-approve" *sop* *approval* *raci* *.md *.yaml *.yml 2>/dev/null || true

# Validate SOP/RACI CSVs for missing role_owner, backup_role, or sla_hours
python3 -c "import glob, csv; [print(f, i) for f in glob.glob('*sop*.csv') + glob.glob('*raci*.csv') + glob.glob('*approval*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not all(r.get(k) for k in ('step', 'role_owner', 'backup_role', 'sla_hours'))]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require explicit `bounce_count >= 2` escalation to a human lead so rejected submissions cannot loop indefinitely between requester and reviewer.
- Separate pre-flight eligibility checks from discretionary approval so incomplete requests fail in < 2 minutes instead of sitting in an executive queue.
- **Aircraft Weight and Balance Trim Miscalculation**: Loading heavy cargo without calculating the precise aircraft center of gravity (CG) envelope moments causes severe longitudinal pitch instability during takeoff rotation. Fix: Enforce dual-signature validation of automated Electronic Flight Bag (EFB) weight and balance load sheets prior to flight door closure.
- **Alert Fatigue Threshold Flooding**: Configuring low-priority warning alerts to trigger high-urgency wake-up pages on PagerDuty desensitizes engineers, leading to missed critical outages during off-hours. Fix: Reserve PagerDuty pages strictly for customer-impacting P1 outages, routing non-critical warnings to batched Slack digest channels.
- **Altimeter QNH Pressure Setting Drift**: Descending into low-pressure weather systems without updating altimeter barometric pressure settings (QNH) causes the altimeter to indicate an altitude higher than true aircraft height. Fix: Cross-check and update barometric altimeter settings during all transition altitude descent checklists.
- **Auto Responder Infinite Loop**: Configuring automated ticket creation rules to immediately issue auto-reply confirmation emails to incoming messages causes infinite loop floods when emailing another auto-responder. Fix: Check incoming email headers for Precedence: bulk, Auto-Submitted: auto-generated, or X-Autoreply and suppress auto-confirmations.
- **Commercial AI Model Data Copyright**: Scraping and training commercial generative AI models on copyrighted digital artwork without explicit commercial licensing exposes the company to massive copyright infringement lawsuits. Fix: Train commercial AI models exclusively on public domain datasets or explicitly licensed commercial image repositories.
- **Escalation Ping-Pong Loop**: Routing support tickets between tier-2 engineering teams without mandating a single assigned owner creates a ping-pong escalation loop where tickets languish unresolved. Fix: Enforce a single, permanent 'Ticket DRI' (Directly Responsible Individual) who retains ownership even while soliciting help from cross-functional teams.
- **Flight Crew Circadian Duty Exceedance**: Scheduling long-haul flight duty periods without adjusting for Windows of Circadian Low (WOCL) time zone shifts causes severe pilot micro-sleep fatigue during landing phases. Fix: Enforce automated Flight Time Limitations (FTL) software that mandates extended rest periods for multi-time-zone transcontinental flights.
- **Free Surface Effect Vessel Heeling**: Operating cargo vessels with multiple partially-filled (slack) liquid ballast tanks creates a free surface effect that drastically reduces metacentric height (GM) and vessel stability. Fix: Keep ballast tanks either 100% full or 100% empty during transit to eliminate sloshing liquid momentum.
- **Grey Market Counterfeit Insertion**: Purchasing electronic components from unverified grey-market brokers to bypass lead-time shortages introduces high rates of counterfeit or refurbished parts into production. Fix: Enforce strict anti-counterfeit procurement SOPs requiring purchases exclusively from franchised distributors or authorized original component manufacturers.
- **Incident Command Role Ambiguity**: Responding to major production incidents without explicitly designating a single Incident Commander (IC) leads to conflicting production changes and chaos. Fix: Mandate that the first responder assumes the IC role immediately, delegating investigation tasks while maintaining sole authority over production commands.
- Copying open-source library source code directly into commercial repositories while stripping original copyright and license headers violates MIT/BSD license terms. Fix: Retain all original copyright and license header notices in vendored source files or maintain an automated THIRD_PARTY_NOTICES attribution file.
- Operating marine diesel engines in shallow coastal waters without inspecting raw water sea strainers causes debris clogging that starves heat exchangers of cooling water. Fix: Inspect and clear raw water sea strainers daily and install high-flow dual-basket strainers with changeover valves.
- Publishing standard operating procedures without a named role owner and scheduled review date allows instructions to drift from live tools until an incident exposes broken steps. Assign an explicit owner and quarterly review cadence.
- When an SOP defines who approves a change but omits who is authorized to halt or roll it back during an incident, responders stall waiting for sign-off; assign a named on-call rollback authority in every approval gate.
- When an approval gate routes exclusively to one named manager without a delegated backup role, vacations and sick leave freeze routine deployments or invoices; route approval gates to a role group or require an automatic PTO delegate.
- Deleting or archiving an active approval chain leaves pending workflow tickets in an orphaned, un-actionable state. Fix: Implement a cascade rule that either auto-cancels or assigns orphaned tickets to a default administrator pool.
- Failing to inspect and replace depleted zinc or aluminum sacrificial anodes on metal ship hulls allows seawater electrolytic action to rapidly corrode aluminum and steel hull fittings. Fix: Mandate semi-annual hull anode mass inspections and replace anodes when mass drops below 50%.
- Sourcing a critical hardware component exclusively from a single overseas supplier without qualifying a secondary alternate source leaves production vulnerable to supply chain halts. Fix: Qualify and maintain active dual-sourcing contracts with at least two geographically separated suppliers for all critical components.
- Allowing support agents to switch ticket status to 'Waiting on Customer' to pause the internal SLA breach timer without actually answering the customer's question games metrics and degrades CSAT. Fix: Audit 'Waiting on Customer' status changes using automated QA sampling and require a mandatory public comment before pausing SLA clocks.
- When approval chains require N-of-M quorum sign-offs, deactivating an active member account without updating threshold rules locks pending approvals in an unresolvable state; require automated quorum recalculation and fallback routing whenever member accounts are deactivated.
- Assigning out-of-office backup approval roles to peers in the same team without a global fallback lead creates circular delegation loops when multiple team members are away simultaneously. Require hierarchical escalation to a designated department lead after one delegation hop.
- Configuring a multi-step SOP where two departments are set to mutually approve each other's fallback requests causes an infinite workflow deadlock. Fix: Enforce a strict hierarchical directed acyclic graph (DAG) structure for approval workflows without cycles.
- Calculating Service Level Agreement (SLA) deadlines using local server time causes false breaches during daylight saving transitions. Fix: Normalize all workflow timestamps to UTC before evaluating SLA durations and deadlines.
- Allowing un-monitored third-party use of a registered brand name as a generic verb or noun leads to trademark genericide and total loss of trademark protection. Fix: Enforce strict corporate brand usage guidelines (e.g., 'search with BrandName' instead of 'BrandName it') and issue formal brand usage notices.
- Relying on disaster recovery runbooks that haven't been validated via simulated GameDay exercises leads to broken scripts and failed failovers during real outages. Fix: Schedule mandatory quarterly 'GameDay' disaster simulations to test and update all automated failover scripts and manual runbook steps.
- Failing to continuously monitor the financial health and credit ratings of key tier-1 manufacturing vendors leads to sudden production halts when vendors declare bankruptcy. Fix: Implement automated quarterly vendor financial risk assessments and establish escrow agreements for critical tooling molds and IP.
- Deduplicate incoming approval webhook callbacks using idempotency keys to prevent duplicate execution of multi-step procurement workflows.
- Prune low-value mandatory sign-off steps where reviewers click approve without reading so attention stays sharp for genuinely high-risk financial or security gates. Excessive checkpoints train teams into blind rubber-stamping.
- Configuring approval workflows with one mandatory approver and no backup delegate blocks urgent operations during vacations or time-off. Pair every approval gate with a secondary delegate and escalation timeout.
- Assigning mandatory sign-off exclusively to one named individual without an out-of-office delegate stalls urgent releases and purchase orders whenever that person is unavailable; assign role-based approver groups with escalation timeouts.
- Assigning a required approval step to a single named person instead of a role group with a backup delegate blocks urgent launches or purchases whenever that approver is unavailable. Route approvals to role-based queues with documented out-of-office delegation and escalation SLAs.
- Assign a designated delegate approver and an automatic escalation timeout for every sequential approval step in procurement or release SOPs. Single-person approval bottlenecks freeze time-sensitive work whenever the primary owner is traveling or on leave.
- Formatting operational checklists as dense multi-paragraph narratives forces stressed operators to re-read whole pages mid-task and skip critical safety or verification steps. Rewrite procedures as numbered imperative checks with bolded stop conditions.
- Stamp every standard operating procedure with a named owner, last-verified date, and scheduled review cadence. Ownerless SOPs decay silently until new staff execute obsolete instructions during critical incidents.
- Publishing operational runbooks once without assigning an owner or periodic freshness date allows renamed tools and changed contacts to rot silently until an outage hits. Tag every SOP with a named owner and quarterly or semi-annual verification date enforced in wiki reminders.
- Stacking sequential approvals on small low-risk requests encourages rubber-stamping and pushes teams toward shadow workarounds. Tier approval depth strictly to dollar value or blast-radius exposure.
- Requiring every sequential approver by individual name rather than role stalls expense, release, or procurement queues whenever one reviewer is out of office. Assign approval gates to role groups with automatic timeout escalation and delegated backup approvers.
- Add a concise one-line revision note at the top of updated SOPs stating what changed and why rather than silently editing steps. Returning staff relying on muscle memory otherwise miss newly added safeguards.
- Embedding unversioned UI screenshots in SOPs without a periodic review owner turns onboarding guides misleading after minor tool updates. Attach a last-verified date and owner to every operational SOP.
- Drafting standard operating procedures solely from an expert's memory omits tacit clicks, permissions, and edge-case warnings that trip up first-time followers; validate every new SOP by watching an unfamiliar teammate execute it end to end.
- Relying on veteran authors to proof their own SOPs overlooks hidden tribal knowledge and skipped permission steps. Have a fresh operator execute the written SOP verbatim before marking it final.

- Enforce the single-Accountable rule on every SOP step and approval gate in a RACI matrix (multiple Responsible contributors allowed, zero or multiple Accountable owners forbidden) so final sign-off authority never stalls.
