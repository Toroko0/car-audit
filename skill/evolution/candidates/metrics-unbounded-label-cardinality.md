# Candidate: High-Cardinality Metric Labels Trigger Alerting Backend OOM
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Never attach unbounded identifiers such as user IDs, request IDs, or raw URLs as Prometheus or metrics labels. High-cardinality label combinations multiply active time series exponentially and crash telemetry storage nodes.
Source Context: Backend service exporting per-user request counters directly as labeled metrics
Evidence: Memory consumption on the metrics collector spiked abruptly during traffic growth until user-level attributes moved into structured logs and traces instead of metric labels.
