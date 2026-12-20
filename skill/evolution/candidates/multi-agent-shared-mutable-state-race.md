# Candidate: Parallel Subagent Shared Mutable State Race
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Running parallel subagents that write directly to shared mutable state keys without locking or reducers lets slower workers silently overwrite earlier outputs. Isolate writes to per-agent keys or branches and reconcile results in a single deterministic reducer step.
Source Context: parallel multi-agent workflow orchestration
Evidence: Concurrent graph branches updating the same state field exhibit last-write-wins data loss when completion order varies across runs.
