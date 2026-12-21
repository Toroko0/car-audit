# Candidate: Observability Metric Label High-Cardinality Explosion
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Attaching unbounded values such as user IDs, email addresses, or trace IDs as metric labels multiplies series counts and crashes monitoring backends. Restrict metric labels to low-cardinality enums and put IDs in logs.
Source Context: Production Prometheus metrics instrumentation
Evidence: Monitoring memory spikes abruptly after a deploy adds raw tenant request IDs to latency histograms.
