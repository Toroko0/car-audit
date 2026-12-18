# Candidate: Expand-Contract Migration Pattern Enforcement
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Destructive database schema migrations without backward-compatible rollout phases cause downtime; enforce multi-phase expand-contract migration patterns.
Source Context: zero-downtime deployment pipeline applying relational database column removals
Evidence: Dropping active column before code release caused immediate SQL exception failures across running services
