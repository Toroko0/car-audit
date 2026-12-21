# Candidate: Employee Handover Missing Service Account Ownership
Target: playbooks/operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers.md
Rule: Transferring documents during staff offboarding without auditing personal tokens, cron jobs, and alert ownership breaks automated workflows weeks later. Move recurring integrations to team-owned service accounts before deactivation.
Source Context: Operations role transition handover checklist
Evidence: Nightly report pipeline fails silently after the departing owner's email account is disabled.
