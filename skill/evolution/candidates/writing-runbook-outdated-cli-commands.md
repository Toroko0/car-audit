# Candidate: Incident Runbooks With Unverified CLI Commands
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Leaving untested CLI flags or stale dashboard links in incident runbooks wastes critical recovery time during live outages. Validate runbook commands periodically during game days and update them alongside infrastructure changes.
Source Context: On-call incident response documentation
Evidence: Responders hit syntax errors or 404 dashboard links when executing runbooks written months earlier
