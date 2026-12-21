# Candidate: Operational Runbooks Lack Clear Escalation Owner When Step Fails
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Name a concrete fallback escalation channel and owning team directly below each high-risk remediation command inside incident runbooks. Dead-end instructions leave tired on-call engineers stuck during unfamiliar failures.
Source Context: Database failover runbook lacking guidance when automated promotion stalls halfway
Evidence: On-call responders lost crucial minutes locating backup specialists; adding explicit escalation tags beside risky steps cut incident duration cleanly.
