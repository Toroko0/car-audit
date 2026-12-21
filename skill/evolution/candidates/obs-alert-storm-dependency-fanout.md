# Candidate: Symptom-Free Alert Storm During Outage
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: When every downstream service pages independently on the same upstream failure, alert storms obscure the primary incident; route pages on user-facing SLO symptoms and group or inhibit derivative alerts.
Source Context: Distributed backend outage where one database blip fired 60 separate pager alerts in two minutes
Evidence: Responders spent 15 minutes silencing redundant downstream timeout alerts before isolating the saturated primary node.