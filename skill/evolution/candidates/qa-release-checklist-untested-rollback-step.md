# Candidate: QA Release Checklist Untested Rollback Step
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Checking off a rollback-plan checkbox without confirming backward-compatible database schemas leaves teams stuck during failed deploys; test the exact rollback command against staging before approving production promotion.
Source Context: Production release readiness review
Evidence: A failed rollout could not revert cleanly because a destructive column drop shipped inside the same release step.
