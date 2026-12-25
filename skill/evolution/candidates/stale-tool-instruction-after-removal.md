# Candidate: Stale Instructions Referencing Removed Tools

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Removing a helper tool without pruning its system-prompt instructions makes the assistant hallucinate calls or stall mid-task. Version prompt templates alongside tool registries and verify alignment before each rollout.
Source Context: Prompt maintenance audits after iterative workflow refactors in automated assistant deployments.
Evidence: Automated prompt-schema sync checks eliminated failed calls caused by retired tool names.
