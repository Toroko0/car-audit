# Candidate: Runbook Command Missing Copy-Safe Variables
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Embedding literal production IDs or trailing comments inside multi-line incident runbook commands risks accidental copy-paste against the wrong environment; isolate editable env variables at the top with a dry-run echo check.
Source Context: Incident response operational runbook template
Evidence: An on-call engineer pasted a sample command containing a stale cluster name during an outage, stalling recovery steps.
