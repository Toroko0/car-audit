# Candidate: Incident Runbooks Linking Unmaintained Dashboards Fail On-Call Triage
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Embedding brittle URLs or deleted CLI flags inside alert runbooks turns three-in-the-morning incident triage into a scavenger hunt for working diagnostics. Validate runbook commands and dashboard links during quarterly game-day drills and keep one plain-text query fallback inside the doc.
Source Context: SRE on-call runbook maintenance
Evidence: Game-day drills routinely expose dead metrics links and deprecated diagnostic flags prior to real production pages.
