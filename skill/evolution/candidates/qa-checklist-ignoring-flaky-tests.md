# Candidate: QA Checklist Treating Flaky Tests as Acceptable Noise
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Normalizing blind re-runs on intermittent CI failures trains engineers to ignore genuine regressions hidden inside flaky suites. Quarantine flaky tests immediately with an owner and SLA to fix or delete.
Source Context: Automated QA release gating workflow
Evidence: Real checkout race condition ships to production after reviewers dismissed it as another flake.
