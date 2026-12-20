# Candidate: Model Serving Endpoint Without Dynamic Batching Bounds
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: When an inference server waits for a full batch size without a max-queue-delay timeout, low-traffic periods suffer high p99 latency spikes; set both max batch size and a tight millisecond batch-wait deadline.
Source Context: ML serving latency audit
Evidence: Off-peak inference requests stalled waiting for batch fill until a 10ms batching timeout was added.
