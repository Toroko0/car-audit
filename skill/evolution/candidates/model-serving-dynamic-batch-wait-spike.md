# Candidate: Model Serving Dynamic Batch Timeout Spike
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Configuring large dynamic batch sizes without a tight max queue delay penalizes low-traffic periods with avoidable tail latency. Tune max batch wait time to stay well below the caller SLA budget.
Source Context: GPU model inference serving cluster
Evidence: Single overnight API requests wait hundreds of milliseconds for a batch that never fills.
