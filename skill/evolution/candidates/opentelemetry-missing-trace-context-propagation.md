# Candidate: OpenTelemetry Missing Trace Context Propagation
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Explicitly propagate W3C trace context headers across asynchronous message queues and inter-service HTTP calls to maintain end-to-end distributed tracing visibility.
Source Context: Microservice asynchronous message publisher and consumer
Evidence: Distributed traces fractured into disconnected segments across queue boundaries because background workers failed to extract and inject OpenTelemetry traceparent headers.
