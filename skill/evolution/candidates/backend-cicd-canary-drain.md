# Candidate: Dropped Connections on Termination
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Configure load balancers with connection draining (deregistration delay) before terminating old container instances.
Source Context: Canary rollout process
Evidence: Users experienced 502 Bad Gateway errors because active connections were forcefully severed during pod termination.
