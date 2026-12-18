# Candidate: Synchronous Logging Interceptor
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use asynchronous logging inside gRPC interceptors to prevent I/O blocking from degrading the throughput of the main gRPC server threads.
Source Context: gRPC observability interceptor
Evidence: Server throughput dropped by 50% because the logging interceptor synchronously wrote structured JSON to a slow standard output stream on every request.
