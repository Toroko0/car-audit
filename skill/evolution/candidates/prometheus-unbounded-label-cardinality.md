# Candidate: Avoid Unbounded High-Cardinality Metric Labels
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Never attach unbounded values such as user IDs, email addresses, request IDs, or raw unnormalized URL paths as time-series metric labels; emit those fields in structured logs or traces so the metric store index does not exhaust memory.
Source Context: Service instrumentation exporting Prometheus counters and histograms
Evidence: Each distinct label key-value tuple creates a separate time series, so combining unbounded identifiers causes combinatorial index growth and out-of-memory crashes.
