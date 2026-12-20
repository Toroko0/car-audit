# Candidate: Model Serving Readiness Probe Passes Before First Warmup Inference
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Marking GPU inference replicas ready as soon as the HTTP port opens allows load balancers to route live traffic before CUDA kernels and lazy caches compile, causing p99 latency spikes on every scale-out event. Run a synthetic warmup inference call before flipping readiness probes green.
Source Context: Autoscaled GPU model serving deployment on container orchestration
Evidence: Newly scaled replicas pass TCP readiness instantly yet timeout on initial customer requests while JIT kernels initialize.
