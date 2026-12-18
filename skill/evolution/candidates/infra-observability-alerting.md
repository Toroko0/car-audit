# Candidate: Symptom-Based SLO Alerting Thresholds
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: High-cardinality alert metrics without deduplication create alert fatigue; enforce symptom-based SLO alerting thresholds.
Source Context: microservice telemetry monitoring emitting granular internal debugging metrics
Evidence: Excessive low-level CPU warning alerts masked critical customer-facing error rate spikes
