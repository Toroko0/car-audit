# Candidate: ML Model Serving Cold-Start Timeout Spike
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Scaling GPU inference replicas down to zero without warming weights on startup triggers client request timeouts during the first traffic burst; keep at least one warm replica or use readiness probes gated on a dummy inference pass.
Source Context: Autoscaled model serving endpoint
Evidence: Morning traffic spikes triggered HTTP timeout errors while new containers downloaded and compiled model weights.
