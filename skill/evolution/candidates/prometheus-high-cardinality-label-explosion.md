# Candidate: Prometheus High Cardinality Label Explosion
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Never use high-cardinality values (such as raw user IDs, email addresses, or unconstrained UUIDs) as Prometheus metric label keys to prevent time-series database memory exhaustion.
Source Context: Application metrics monitoring and telemetry instrumentation
Evidence: A developer added raw user IDs as metric labels, generating 10 million unique time-series series within hours and crashing the Prometheus metrics storage server.
