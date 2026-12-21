# Candidate: Release Checklist Skipping Forward-Only Migration Warning
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Treating releases with column drops or irreversible data transforms like normal rollbacks breaks older app binaries if reverted mid-deploy. Flag forward-only migrations explicitly in release checklists.
Source Context: Production deployment QA gate checklist
Evidence: Emergency app rollback crashes instantly because the renamed column no longer exists.
