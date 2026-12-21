# Candidate: Multi-Agent Context Shares Mutable Global Scratch File Without Locking
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Assign each parallel worker subagent a unique isolated output path and merge results inside the coordinator step rather than letting sibling agents overwrite one shared file. Concurrent writes race silently and drop earlier worker findings.
Source Context: Parallel research workflow instructing three agents to append summaries to one shared note
Evidence: Simultaneous file saves overwrote sibling entries unpredictably; moving to per-agent output paths preserved every finding cleanly.
