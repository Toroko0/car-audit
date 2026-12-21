# Candidate: Release Checklist Omitting Post-Deploy Smoke Check
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Treating a successful deploy pipeline exit code as proof of healthy production misses broken asset paths and missing runtime flags. Run an automated critical-path smoke check immediately after every release.
Source Context: Production release verification checklist
Evidence: Site serves blank white pages for twenty minutes after a green deploy missed a bad base URL.
