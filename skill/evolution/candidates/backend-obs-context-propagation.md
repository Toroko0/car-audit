# Candidate: Broken Trace Context Propagation
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Explicitly inject and extract trace context headers (e.g., W3C Traceparent) when publishing and consuming asynchronous messages from queues.
Source Context: RabbitMQ event publisher
Evidence: The trace completely broke between the web layer and the background worker because the trace headers were not copied into the AMQP message.
