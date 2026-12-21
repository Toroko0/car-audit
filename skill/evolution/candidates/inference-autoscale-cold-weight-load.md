# Candidate: Inference Server Scaling Cold Without Model Preload
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Routing live requests to newly spun-up inference replicas before weights finish loading triggers cascading 504 errors during traffic bursts. Gate readiness probes on a completed warmup inference call.
Source Context: Autoscaled GPU model serving fleet
Evidence: Traffic spike triggers scale-out that temporarily raises error rates during replica startup.
