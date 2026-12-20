# Candidate: OOMKilled Container Loop
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Align JVM/V8 heap sizes with Kubernetes memory limits (e.g., -XX:MaxRAMPercentage=75) to prevent the OOMKiller from terminating the pod abruptly.
Source Context: Java Spring Boot microservice
Evidence: The pod repeatedly restarted with OOMKilled because the JVM allocated 4GB of heap while the Kubernetes limit was set to 2GB.
