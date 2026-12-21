# Candidate: Change Rollout Missing Staged Percentage Gate
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: Turning on major customer-facing changes for all users in a single switch forces emergency rollbacks under peak ticket volume. Stage rollouts through canary cohorts with clear pause metrics between rings.
Source Context: Enterprise change management rollout plan
Evidence: Single workflow flag change breaks invoicing for every active tenant simultaneously.
