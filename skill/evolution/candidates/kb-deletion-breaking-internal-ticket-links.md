# Candidate: Knowledge Base Deletion Breaking Internal Links
Target: playbooks/operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers.md
Rule: Purging obsolete wiki pages outright breaks hyperlinks embedded across postmortems, onboarding checklists, and alert payloads. Move retired docs to an archive banner linking directly to the current replacement.
Source Context: Internal documentation lifecycle hygiene
Evidence: On-call alert links straight to a missing wiki page after cleanup deleted the legacy runbook.
