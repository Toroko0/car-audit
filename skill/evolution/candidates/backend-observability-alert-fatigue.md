# Candidate: Alert Fatigue on Non-Actionable Errors
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Route expected client errors like 400 Bad Request or 401 Unauthorized to informational dashboards, not paging alerts.
Source Context: On-call alerting configuration
Evidence: Engineers ignored a critical database outage page because the system routinely paged them for basic client validation failures.
