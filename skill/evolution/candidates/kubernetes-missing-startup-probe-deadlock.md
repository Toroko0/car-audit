# Candidate: Kubernetes Missing Startup Probe Deadlock
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Always define distinct `startupProbe`, `livenessProbe`, and `readinessProbe` configurations in Kubernetes manifests to prevent liveness probes from killing slow-starting containers prematurely.
Source Context: Kubernetes Deployment manifest configuration
Evidence: A legacy application with a 60-second JVM startup time was repeatedly terminated by Kubernetes liveness probes because startup checks were omitted.
