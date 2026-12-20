# Candidate: Multi-Agent Handoff Loses Source Citations Across Summarization Hop
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Passing intermediate findings between subagents exclusively as free-form prose summaries strips original source paths, line numbers, and verbatim quotes, forcing the final verifier to trust ungrounded claims. Enforce a structured handoff schema carrying explicit source references alongside summaries.
Source Context: Multi-agent research and synthesis orchestration pipeline
Evidence: Downstream writer agents fabricate or misattribute citations when upstream researcher summaries omit exact file links.
