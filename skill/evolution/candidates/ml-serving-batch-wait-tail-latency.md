# Candidate: Unbounded Dynamic Batching Inflates Inference Tail Latency
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Setting overly long dynamic-batch wait windows during low-traffic periods stalls early requests waiting to fill GPU batches, spiking p99 response latency. Tune max batch delay strictly within the latency SLO budget and monitor queue wait time separately from forward-pass runtime.
Source Context: real-time machine learning inference serving
Evidence: A 500 ms batch timeout improved peak throughput but pushed off-peak single-user inference requests past client timeout thresholds.
