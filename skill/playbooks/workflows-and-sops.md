# Domain Playbook: Business Workflows, Processes & SOPs

*Covers: operational pipelines, approval chains, customer support flows, onboarding, and standard operating procedures.*

## Map
Trigger; every step with owner, tool, input, output, and duration; decision gates and criteria; handoffs; approvals; exit/done conditions; exception paths; metrics; system of record.

## Simulate
- Run **three concrete cases** end-to-end: standard, messy (missing/bad input), and exception (urgent, high-value, non-standard).
- **Ownership trace at every handoff:** who holds the baton, how they are notified, and what happens when they are out of office.
- **Queue time vs. touch time:** separate waiting from working.
- **Single-point-of-failure test:** remove each person or tool in turn.
- **10x volume run:** identify the first bottleneck to break.

## Typical Failures
Ownerless steps; approvals adding delay without information; infinite rework loops; manual data re-entry across handoffs; no definition of "done"; undocumented exceptions forcing improvisation; activity metrics instead of outcome metrics; silent failure on lost handoffs.

## Edge Cases
Incomplete customer submission; duplicate requests; requests straddling two categories; staff turnover; tool outage mid-flow; compliance audit; seasonal peak load.

## Personas
Day-1 new hire; veteran using informal workarounds; customer/requester; auditor; colleague covering vacation.

## Learned Edge Cases
*(Cap: ≤12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
