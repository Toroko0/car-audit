# Candidate: Pods Killed Before Load Balancer Drains In-Flight Requests
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Add a preStop sleep hook shorter than terminationGracePeriodSeconds on Kubernetes web services so pods stop accepting new traffic and finish in-flight requests before receiving SIGTERM. Immediate shutdown races with endpoint removal across kube-proxy and ingress controllers, causing transient 502 errors during rolling deploys.
Source Context: Stateless web service running behind an ingress controller during rolling container updates
Evidence: Rolling restarts dropped active HTTP connections with upstream reset errors until a 10-second preStop sleep paired with a 30-second grace period allowed endpoint propagation to finish cleanly.
