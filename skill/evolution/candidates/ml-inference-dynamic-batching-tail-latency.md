# Candidate: Dynamic Batching Queue Delay Spikes Inference Tail Latency
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Configuring large dynamic-batching wait windows to maximize accelerator utilization stalls individual requests during low-traffic periods and breaches tail-latency SLAs. Set a tight maximum queue delay in microseconds and dispatch partial batches when the timer expires.
Source Context: model inference serving cluster
Evidence: Requests arriving below the preferred batch size wait for the full queue timeout before execution, pushing p99 latency above target during off-peak traffic.
