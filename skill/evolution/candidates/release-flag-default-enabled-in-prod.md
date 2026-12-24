# Candidate: New Release Feature Flags Defaulting to Enabled in Production

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: When newly deployed feature flags omit an explicit production default and fall back to enabled, unfinished code paths activate immediately for all users on deploy. Require every new flag to default to off in production manifests and block release sign-off until staged rollout steps are recorded.
Source Context: Release engineering team managing progressive rollouts via configuration flags
Evidence: Reliability practices require safe default states and explicit rollback readiness before shifting live traffic
