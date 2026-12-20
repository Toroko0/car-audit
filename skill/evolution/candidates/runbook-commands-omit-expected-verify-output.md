# Candidate: Runbook Troubleshooting Steps Omit Expected Normal Output Check
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Listing remediation shell commands in on-call runbooks without describing expected healthy output leaves stressed responders unsure whether a fix actually succeeded or worsened the outage. Pair every corrective command with a clear verification snippet and expected result.
Source Context: Production SRE incident response runbook quality audit
Evidence: On-call responders re-run destructive restart steps twice because the runbook omits how to confirm queue drain recovery.
