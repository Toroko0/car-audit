---
id: knowledge-and-communication/writing-and-comms/runbooks-and-postmortems
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [runbooks, postmortems, incident-response, sre, rca]
---
# Domain Playbook: Runbooks and Postmortems
*Covers: On-call alert runbooks, disaster recovery playbooks, blameless incident postmortems, timelines, and corrective action items.*

## Map
- **Trigger & Severity Triage**: Map exact alert name/query, severity threshold (SEV-1..SEV-3), user-facing symptom, and immediate blast radius check.
- **Mitigation-First Decision Tree**: Separate fast stabilization (rollback, traffic shift, feature flag kill-switch) from slow root-cause forensics.
- **Verification & Escalation Chain**: List exact health checks confirming recovery, primary/secondary escalation roles, and comms cadence.
- **Postmortem Evidence Spine**: Trace UTC timeline (`detect -> page -> mitigate -> resolve`), contributing factors, what went well, and "where we got lucky."
- **Action Item Contract**: Bind every corrective item to a single owner, priority (`P0/P1/P2`), concrete acceptance test, and due date.

## Simulate
1. **03:00 AM Cognitive Load Test**: Time an unfamiliar engineer walking the runbook from alert trigger to mitigation command. Target `<= 3` screen hops and `<= 5 minutes` to first safe mitigation; flag walls of prose or missing exact commands.
2. **MTTR Math Check**: Sum `MTTD + MTTT (triage) + MTTM (mitigate)` from the postmortem timeline and compare against SLA/SLO error-budget burn (`downtime_min / monthly_budget_min * 100%`).
3. **Blamelessness & Causal Depth Audit**: Scan for person-blaming phrasing ("engineer forgot to...") and verify each human slip traces to a missing guardrail (no dry-run, missing CI gate, ambiguous prompt).
4. **Action Item Preventability Check**: Ensure `>= 1` `P0/P1` item eliminates the failure class or cuts detection/mitigation time by `>= 50%`, rather than only adding "write better docs" or "be careful."
5. **Dry-Run & Safety Guardrail Check**: Verify destructive runbook commands (`DELETE`, `scale=0`, `failover`) state precondition checks, blast radius, and abort criteria first.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Investigation Before Mitigation | Runbook starts with log-grepping before rollback | Extends customer outage while responder hunts root cause |
| Stale Dashboard / Broken Command | Linked chart or CLI flag changed months ago | Responder wastes 20 minutes debugging the runbook itself |
| "Human Error" Root Cause | Postmortem stops at "operator ran wrong script" | Systemic hazard remains; next on-call repeats the mistake |
| Orphan Action Items | "Improve monitoring" with no owner or due date | Corrective work evaporates; repeat incident in 60 days |
| Missing Recovery Verification | No post-action metric or smoke test specified | Team declares all-clear while queue backlog still drops data |
| Unbounded Escalation Gap | Escalation names a single departed engineer | Incident stalls when primary is unreachable |

## Edge Cases
- **Cascading / Multi-Alert Storm**: 15 alerts fire simultaneously; runbook lacks symptom-vs-cause correlation to isolate upstream dependency failure.
- **Control-Plane Outage**: Runbook relies on internal wiki, CI, or SSO that is itself down during the incident (requires offline/read-only mirror or fallback CLI).
- **Silent Data Corruption**: Service returns `200 OK` while writing bad state; standard latency/error dashboards miss it until customer reports arrive.
- **No-Context Executive Summary**: Postmortem dives into stack traces without stating customer impact %, duration, and revenue/SLA exposure in the first 5 lines.

## Personas
- **Sleep-Deprived First-Time On-Call**: Needs exact copy-paste verification commands, safe defaults, and clear escalation triggers under high stress.
- **Incident Commander**: Needs clear SEV criteria, comms update intervals, and role boundaries.
- **External Enterprise Customer (Sanitized View)**: Reads root cause, impact window, and structural prevention steps without internal jargon.
- **Engineering VP / Auditor**: Tracks repeat-incident rate, SLO burn, and `P0` action-item closure rate at 30 days.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
