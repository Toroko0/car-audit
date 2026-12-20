# Candidate: Concurrent Deployment Race
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Enforce pipeline concurrency limits or deployment locks to prevent two simultaneous PR merges from deploying in overlapping, destructive orders.
Source Context: Continuous deployment pipeline
Evidence: Two merges triggered deploys. The older commit deployed second, silently overwriting the newer feature in production.
