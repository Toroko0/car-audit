# Candidate: Conntrack Table Exhaustion
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Monitor and increase the nf_conntrack_max limit on Kubernetes nodes handling massive amounts of short-lived TCP connections (e.g., IoT gateways).
Source Context: Node kernel networking
Evidence: The node dropped all incoming packets silently because the Netfilter connection tracking table reached its maximum limit.
