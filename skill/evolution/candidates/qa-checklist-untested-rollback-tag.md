# Candidate: QA Release Checklists Skip Rollback Dry-Run Verification
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Verify the exact rollback command or previous stable container tag exists and remains compatible with current schema before approving production deploys. Untested rollback plans fail immediately during high-pressure incidents.
Source Context: Release checklist confirming forward deploy steps without validating backward compatibility
Evidence: A rollback attempt failed on a dropped column during an outage; adding backward-compatibility checks kept rollbacks reliable.
