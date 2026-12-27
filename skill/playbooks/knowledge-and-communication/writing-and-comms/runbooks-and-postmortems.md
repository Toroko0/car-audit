---
id: knowledge-and-communication/writing-and-comms/runbooks-and-postmortems
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [runbooks, postmortems, incident-response, sre, rca]
file_types: ["*.mdx", "*.yaml", "*.sh"]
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

## Line-Level & Implementation Checks
- **Command Placeholder Marker Hygiene**: Inspect every copy-pasteable shell/SQL/kubectl snippet in `*.md` and `*.sh` to ensure variable inputs use explicit `<CLUSTER_NAME>` / `<POD_ID>` markers rather than bare `example-pod` strings that look runnable verbatim.
- **Destructive Command Guardrails**: Verify every mutating/destructive command (`DELETE`, `scale=0`, `failover`, `rm`) is preceded by a read-only precondition check, blast-radius note, and abort criteria.
- **Stale Owner, Dashboard & Alert Links**: Check escalation tables and `*.yaml` alert configs for broken dashboard URLs, departed individual names instead of rotation handles, and mismatched alert names.
- **Postmortem Timeline & MTTR Arithmetic**: Verify all timeline timestamps use consistent `UTC` (`YYYY-MM-DDTHH:MMZ`) in chronological order and `MTTD + MTTT + MTTM` matches total impact duration.
- **Blameless Language & Action Item Contract**: Scan postmortems for person-blaming phrasing (`"engineer forgot"`, `"operator error"`) and confirm every action item has a single owner, `P0/P1/P2` priority, due date, and concrete verification test.

## Verification Commands
- `shellcheck *.sh` — lints runbook helper scripts for quoting, `set -euo pipefail`, and unsafe variable expansions.
- `lychee --no-progress *.md *.mdx` — checks dashboard, alert-rule, and escalation links for `404`s.
- `yq '.' *.yaml > /dev/null` — validates alert/runbook YAML configs.
- `rg -ni "(forgot to|human error|TBD|unassigned|example-)" *.md *.sh *.yaml 2>/dev/null || true` — flags blaming language, orphan action items, and unbracketed command placeholders.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Incident Postmortem Attributing Root Cause to Human Error**: When a postmortem concludes operator mistake without identifying missing guardrails, unclear UI, or absent automation, the same failure recurs under stress; keep blame out and pair every human action with a systemic control.
- **Outage Postmortem Individual Operator Blame Assignment**: Attributing incident root causes to individual human error masks underlying systemic process failures. Conduct blameless postmortems focusing on system safeguards, tooling gaps, and automated detection.
- **Incident Runbooks With Unverified CLI Commands**: Leaving untested CLI flags or stale dashboard links in incident runbooks wastes critical recovery time during live outages. Validate runbook commands periodically during game days and update them alongside infrastructure changes.
- Listing generic department names instead of exact paging aliases and escalation channels slows incident triage during off-hours outages. Pin verified escalation targets directly in each runbook header.
- Listing remediation tasks in an incident postmortem without assigning a single owner and target due date turns follow-ups into forgotten wishlists; tie every action item to a tracked issue, named owner, and review date.
- Listing remediation tasks in incident postmortems assigned to vague team names without a single responsible owner, ticket link, and target date leaves root causes open across repeated outages. Require every action item to name one accountable owner and tracked due date before closing review.
- Closing incident reviews with unowned or undated remediation notes lets high-priority fixes vanish into the backlog. Attach one accountable owner, ticket link, and target completion date to every action item.
- Attributing outages to individual human mistakes inside incident reports discourages engineers from sharing near-misses and system gaps openly; focus postmortem narratives strictly on missing guardrails, tooling alerts, and process traps.
- Write incident postmortems blamelessly around broken safeguards, missing alerts, and systemic contributing factors rather than blaming operator error. Blame-oriented writeups incentivize hiding mistakes and delay honest root-cause discovery.
- Attributing outages to individual human error suppresses candid incident timelines and leaves identical system traps armed for the next responder. Focus reviews on missing automated checks and safer defaults.
- Closing an incident review with operator mistake as the final cause discourages candid reporting and leaves the underlying hazard intact for the next responder. Keep postmortems blameless and trace contributing factors until concrete guardrail, tooling, or automated detection changes are assigned.
- Limit postmortem follow-ups to the top three highest-leverage preventive fixes, each tagged with an owner, priority, and target sprint. Sprawling wish lists of twenty unprioritized tickets sit untouched until the same outage repeats.
- Embedding literal production IDs or trailing comments inside multi-line incident runbook commands risks accidental copy-paste against the wrong environment; isolate editable env variables at the top with a dry-run echo check.
- Listing remediation shell commands in on-call runbooks without describing expected healthy output leaves stressed responders unsure whether a fix actually succeeded or worsened the outage. Pair every corrective command with a clear verification snippet and expected result.
- Pointing on-call responders to raw monitoring links without noting normal versus degraded ranges leaves newcomers guessing whether spikes matter. Pair every graph link with explicit alert threshold values.
- Leaving recovery shell commands untested across CLI upgrades causes outage playbooks to throw syntax errors during real emergencies. Smoke-test runbook commands during quarterly game days and pin tool versions.
- Follow every remediation command in an operational runbook with an explicit health-check command and expected output confirming recovery. Stopping at the restart instruction leaves on-call responders guessing whether downstream queues or caches actually cleared.
- Name a concrete fallback escalation channel and owning team directly below each high-risk remediation command inside incident runbooks. Dead-end instructions leave tired on-call engineers stuck during unfamiliar failures.
- Embedding brittle URLs or deleted CLI flags inside alert runbooks turns three-in-the-morning incident triage into a scavenger hunt for working diagnostics. Validate runbook commands and dashboard links during quarterly game-day drills and keep one plain-text query fallback inside the doc.

- Replace vague postmortem follow-ups ("be more careful", "improve testing") with specific systemic fixes, each assigned to one named owner with a concrete due date; keep root-cause analysis blameless by examining system gaps rather than individuals.
- Allowing draft incident postmortems to default to organization-wide or public visibility exposes raw stack traces, customer identifiers, or leaked tokens pasted during triage. Default new postmortem drafts to restricted incident-team access until a redaction check completes before publishing.
- When distributed on-call responders paste chat logs and alert screenshots into a postmortem timeline using mixed local time zones without UTC normalization, causal event order appears inverted across regions. Record every timeline entry in ISO UTC with explicit offset.
- Recording incident timeline entries in local wall-clock time without UTC offsets reverses causal event order across daylight-saving fallbacks and multi-region handoffs. Require ISO 8601 UTC timestamps for every log excerpt, alert trigger, and mitigation step inside runbooks and postmortems.
- Reverting an application binary without flushing dependent edge or session caches continues serving stale corrupted payloads after the incident is marked resolved. List cache purge commands in exact dependency order and verify clean responses before closing the incident bridge.
- When incident responders paste chat excerpts in local time alongside server logs in UTC without explicit offsets, postmortem timelines appear out of order and misattribute root cause delays. Standardize every timeline entry to UTC with explicit zone labels before publishing the review.
- Configuring high-volume error logs to rotate after seventy-two hours wipes out the earliest anomaly signals before engineers complete a delayed incident review the following week. Snapshot affected log slices into immutable storage inside the initial incident response checklist.
- When incident postmortems omit explicit "what got lucky" near-miss notes alongside what actually broke, teams overestimate resilience after a rapid recovery; capture accidental mitigations (e.g., off-peak traffic or manual cache warmers) and convert them into deterministic safeguards.
