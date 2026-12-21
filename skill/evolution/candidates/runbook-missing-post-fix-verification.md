# Candidate: Runbooks Lack Verification Commands After Remediation Steps
Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Follow every remediation command in an operational runbook with an explicit health-check command and expected output confirming recovery. Stopping at the restart instruction leaves on-call responders guessing whether downstream queues or caches actually cleared.
Source Context: Incident response playbook ending immediately after a service restart command
Evidence: Responders closed an alert after restarting a worker, missing a stuck consumer lag that recurred ten minutes later; appending explicit verification checks prevented premature incident closure.
