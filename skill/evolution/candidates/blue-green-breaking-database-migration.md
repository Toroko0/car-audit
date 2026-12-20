# Candidate: Blue-Green Breaking Database Migration
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Separate destructive database schema changes into backward-compatible multi-phase expansions and contractions during rolling deployments to prevent zero-downtime service outages.
Source Context: Zero-downtime deployment pipeline executing DB migrations
Evidence: Dropping a column during a rolling deployment caused active instances running the previous code version to throw SQL errors and crash.
