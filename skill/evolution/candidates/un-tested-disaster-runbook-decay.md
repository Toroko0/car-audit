# Candidate: Un-Tested Disaster Runbook Decay
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Relying on disaster recovery runbooks that haven't been validated via simulated GameDay exercises leads to broken scripts and failed failovers during real outages. Fix: Schedule mandatory quarterly 'GameDay' disaster simulations to test and update all automated failover scripts and manual runbook steps.
Source Context: executing a regional database failover runbook during an AWS outage.
Evidence: The failover script fails because it hardcodes deprecated IAM role names that were deleted 6 months ago, turning a 5-minute failover into a 4-hour manual recovery.
