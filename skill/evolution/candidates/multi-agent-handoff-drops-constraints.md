# Candidate: Multi-Agent Handoffs Lose Shared Constraints Across Summarized Context
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Pass mandatory non-negotiable constraints as a structured immutable payload field on every subagent handoff rather than relying on free-text summaries. Repeated summarization drops strict exclusion rules and formatting bans silently.
Source Context: Orchestrator delegating research and writing tasks across sequential worker agents
Evidence: A third-hop worker violated an excluded-domain constraint dropped during prose summarization; passing an explicit structured constraints array preserved rule compliance across every hop.
