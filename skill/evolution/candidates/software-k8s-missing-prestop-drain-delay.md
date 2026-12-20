# Candidate: Pod Termination Without PreStop Endpoint Drain Delay
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Closing the HTTP listener immediately upon receiving SIGTERM in Kubernetes races with asynchronous endpoint removal in kube-proxy and ingress controllers, causing 502 errors. Add a preStop sleep hook before graceful server shutdown so load balancers drain traffic first.
Source Context: Kubernetes rolling deployments for HTTP services
Evidence: In-flight requests fail with connection refused during pod rollouts when endpoints are still active in kube-proxy
