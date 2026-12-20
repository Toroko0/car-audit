# Candidate: Queue Visibility Timeout Shorter Than Worker Execution
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting a message queue visibility timeout shorter than the worker's worst-case processing time causes in-flight jobs to reappear and run concurrently on duplicate consumers. Set the visibility timeout well above p99 processing duration and extend the lease via heartbeat for long tasks.
Source Context: distributed background job queue consumer
Evidence: Slow jobs exceeding a thirty-second visibility timeout are redelivered while still executing, triggering duplicate side effects across concurrent workers.
