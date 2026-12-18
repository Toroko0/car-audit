# Candidate: Liveness Probe Thread Starvation
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Run health check endpoints on a separate, dedicated HTTP server or thread pool so they remain responsive even if the main application pool is exhausted.
Source Context: Web application server
Evidence: The application experienced a traffic spike, exhausting the thread pool. The liveness probe timed out, causing K8s to kill the healthy (but busy) pod.
