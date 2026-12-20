# Candidate: Distributed Trace Context Loss
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Propagate correlation IDs through all downstream HTTP/gRPC calls and message queues for unified log tracing.
Source Context: Service mesh communication
Evidence: Debugging an order failure was impossible because the trace ID was dropped at the RabbitMQ boundary.
