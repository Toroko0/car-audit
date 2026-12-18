# Candidate: High ndots DNS Amplification
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Set ndots to 1 (or use Fully Qualified Domain Names with a trailing dot) for external API calls to prevent K8s from sequentially searching local cluster domains.
Source Context: External API fetch inside K8s
Evidence: A simple fetch to api.stripe.com generated 5 internal DNS lookup failures (api.stripe.com.cluster.local) before resolving, halving throughput.
