# Candidate: K8s Cont Startup Probe Missing
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Define distinct startup and liveness probes in Kubernetes manifests to prevent premature kills.
Source Context: Kubernetes deployment manifest config
Evidence: Slow-starting legacy app was repeatedly killed by liveness probe prematurely.
