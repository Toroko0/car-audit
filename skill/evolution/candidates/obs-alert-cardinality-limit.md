# Candidate: Obs Alert Cardinality Limit
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Avoid using high-cardinality values as metric labels to prevent time-series database OOM.
Source Context: Application metrics monitoring instrumentation
Evidence: Raw user IDs generated 10M unique series and crashed Prometheus server.
