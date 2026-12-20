# Candidate: Multi-Agent Handoffs Dropping Original User Constraints
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Summarizing conversation history aggressively during agent-to-agent delegation strips exact constraints, exclusions, file paths, and acceptance criteria provided by the user. Pass structured immutable task invariants alongside condensed context on every subagent handoff.
Source Context: delegated multi-agent workflow orchestration
Evidence: Downstream worker agents violate user-specified exclusions whenever parent summaries paraphrase requirements loosely.
