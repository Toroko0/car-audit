# Candidate: 100% Trace Sampling Exhaustion
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Use probabilistic sampling or tail-based sampling for distributed tracing in high-throughput environments to prevent overwhelming the telemetry backend.
Source Context: OpenTelemetry configuration
Evidence: The Jaeger backend crashed and dropped data because the application attempted to send complete trace spans for 50,000 requests per second.
