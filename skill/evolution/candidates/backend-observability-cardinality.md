# Candidate: High Cardinality Metric Explosion
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Never use unbounded values like user IDs, email addresses, or full URLs as metric labels or tags to prevent time-series database crashes.
Source Context: HTTP request latency metrics
Evidence: Adding the user ID as a Prometheus label created 5 million time series, crashing the monitoring cluster.
