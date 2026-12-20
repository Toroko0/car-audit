# Candidate: Async Consumer Unbounded Channel Buffer OOM Crash

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Consuming broker messages into unbounded internal memory channels without applying backpressure causes worker OOM crashes; enforce bounded internal channel capacity and pause broker ingestion when internal buffers reach high watermarks.
Source Context: High throughput event processing consumer worker
Evidence: Worker container OOM-killed after internal Go channel buffered 100,000 unhandled events during downstream database degradation.
