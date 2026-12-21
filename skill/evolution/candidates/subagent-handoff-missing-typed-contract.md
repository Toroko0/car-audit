# Candidate: Subagent Handoff Missing Typed Result Contract
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Returning unstructured narrative summaries from delegated worker agents obscures whether actions succeeded, failed, or remained blocked. Require a minimal structured result envelope stating status, outputs, and errors.
Source Context: Hierarchical agent delegation handoff
Evidence: Parent agent assumes a step completed even though the subagent reported a silent permission error.
