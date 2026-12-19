# Candidate: Skipping Release Smoke Checks During Urgent Hotfixes
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Bypassing basic smoke tests and rollback verification during urgent hotfixes frequently triggers secondary production regressions. Enforce a streamlined 5-minute mandatory hotfix checklist even under incident pressure.
Source Context: Production release and hotfix QA
Evidence: Emergency patches pushed without basic smoke verification break adjacent endpoints and extend total outage duration
