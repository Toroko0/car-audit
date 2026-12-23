# Candidate: Canary Deployment Rollback Conflicting With Forward-Only Flag Defaults

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Rolling back an application binary while an external feature flag remains enabled exposes newly written schema assumptions to older code paths, compounding production errors during incident recovery. Pair every release checklist with a coupled flag-revert step that runs before binary rollback completes.
Source Context: staged production release pipelines combining canary rollouts and remote feature flags
Evidence: Consistent with reliability engineering guidance for safe rollback and error-budget protection during rollouts
