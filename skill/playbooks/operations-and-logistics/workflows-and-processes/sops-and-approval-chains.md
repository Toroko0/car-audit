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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Configuring a multi-step SOP where two departments are set to mutually approve each other's fallback requests causes an infinite workflow deadlock. Fix: Enforce a strict hierarchical directed acyclic graph (DAG) structure for approval workflows without cycles.
- Require explicit `bounce_count >= 2` escalation to a human lead so rejected submissions cannot loop indefinitely between requester and reviewer.
- Calculating Service Level Agreement (SLA) deadlines using local server time causes false breaches during daylight saving transitions. Fix: Normalize all workflow timestamps to UTC before evaluating SLA durations and deadlines.
- Copying open-source library source code directly into commercial repositories while stripping original copyright and license headers violates MIT/BSD license terms. Fix: Retain all original copyright and license header notices in vendored source files or maintain an automated THIRD_PARTY_NOTICES attribution file.
- Failing to inspect and replace depleted zinc or aluminum sacrificial anodes on metal ship hulls allows seawater electrolytic action to rapidly corrode aluminum and steel hull fittings. Fix: Mandate semi-annual hull anode mass inspections and replace anodes when mass drops below 50%.
