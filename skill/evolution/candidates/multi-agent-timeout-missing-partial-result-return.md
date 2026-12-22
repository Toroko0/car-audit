# Candidate: Multi-Agent Timeout Missing Partial Result Return
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Aborting an entire parallel agent fan-out when one slow sub-task hits deadline discards all completed sibling results; emit per-worker status envelopes and return completed outputs alongside explicit timeout markers for failed branches.
Source Context: Parallel multi-agent research workflow
Evidence: One stalled retrieval worker forced full retries of four finished siblings until partial-result aggregation was enabled.
