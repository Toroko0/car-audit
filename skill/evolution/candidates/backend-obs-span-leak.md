# Candidate: Unclosed Tracing Spans
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Always close telemetry spans in a `finally` block to ensure they are recorded and do not leak memory if the business logic throws an exception.
Source Context: Custom distributed tracing wrapper
Evidence: Memory usage crept up over time because failed database queries left active, unclosed spans lingering in the tracer memory.
