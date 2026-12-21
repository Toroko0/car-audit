# Candidate: Model Serving Containers Load Full Artifacts Lazily on First Request
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Warm model weights into memory and execute one synthetic inference pass inside the readiness probe path before admitting production traffic. Lazy first-request loading triggers severe tail-latency timeouts during autoscaling spikes.
Source Context: Autoscaled inference service scaling out new replicas under bursty traffic loads
Evidence: Cold replicas timed out upstream gateways for twenty seconds on their initial request; pre-loading weights and running a startup warmup pass cut scale-out latency spikes cleanly.
