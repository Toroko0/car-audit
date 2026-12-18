# Candidate: Async Message Queue W3C Trace Context Propagation Loss

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing asynchronous queue messages without explicitly serializing W3C trace context headers breaks distributed trace correlation; inject telemetry headers into broker metadata and extract them in consumer context initialization.
Source Context: Distributed microservices telemetry tracing pipeline
Evidence: Trace graph split into two disconnected traces at order placement event queue, obscuring 5-second latency bottleneck in fulfillment consumer.
