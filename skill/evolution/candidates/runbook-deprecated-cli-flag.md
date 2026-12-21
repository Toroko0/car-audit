# Candidate: Runbook Command Using Deprecated CLI Flag
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Leaving recovery shell commands untested across CLI upgrades causes outage playbooks to throw syntax errors during real emergencies. Smoke-test runbook commands during quarterly game days and pin tool versions.
Source Context: On-call incident runbook verification
Evidence: Responder loses ten minutes debugging a removed flag in the database failover script.
