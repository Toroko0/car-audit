# Candidate: CI-CD DB Schema Expand Contract
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Use multi-phase expand-contract migrations for zero-downtime database schema deployments.
Source Context: Continuous deployment pipeline running database migrations
Evidence: Dropping a table column during rolling deployment caused active backend instances to crash.
