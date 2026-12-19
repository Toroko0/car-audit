# Candidate: High-Cardinality Labels Causing Metrics OOM
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Attaching unbounded values such as user IDs, request IDs, or raw URL paths as Prometheus metric labels causes time-series cardinality explosion and collector OOM crashes. Restrict metric labels to bounded enums and record high-cardinality IDs in logs or traces.
Source Context: Service observability and Prometheus instrumentation
Evidence: Metrics scrapers and TSDB storage exhaust memory when unique per-request labels create millions of active series
