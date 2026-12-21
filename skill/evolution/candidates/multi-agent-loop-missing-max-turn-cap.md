# Candidate: Multi-Agent Loop Missing Max Turn Cap
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Pairing critic and executor agents without a hard step cap and repeated-error abort lets stalled debates burn token budgets endlessly. Enforce explicit max turns and escalate to the user on stalled retries.
Source Context: Autonomous multi-agent orchestration loop
Evidence: Two subagents exchange twenty revision turns over a minor formatting mismatch.
