# Candidate: Over-Engineering No-Code Workflows Without Versioning Breaks Rollbacks
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Editing live multi-step visual automations directly in production without duplicating a staging copy leaves zero rollback path when a filter breaks downstream CRM records. Clone production automations before edits, test against synthetic payloads, and keep a changelog note inside the workflow description.
Source Context: operations automation engineering
Evidence: Duplicating automations prior to branch changes enabled instant revert whenever unexpected payload formats triggered errors.
