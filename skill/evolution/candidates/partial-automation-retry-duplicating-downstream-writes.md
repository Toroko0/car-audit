# Candidate: Replaying Failed Multi-Step Workflow Duplicating Early Actions

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: When a multi-step automation fails on step four and an operator replays the entire run from step one without rollback markers, earlier emails and invoice writes execute a second time. Store a completed-step checkpoint or use idempotent keys before retrying failed workflow executions.
Source Context: No-code business process integration syncing orders across billing, CRM, and messaging tools.
Evidence: Distributed workflow reliability guidance stresses idempotent retries and step-level checkpointing to prevent duplicate side effects.
