# Candidate: Multi-Agent Orchestrator Missing Subtask Timeout
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Awaiting parallel subagent responses with no per-task deadline lets one hung external tool call block final synthesis forever. Set bounded worker timeouts and degrade gracefully with partial results noted.
Source Context: Multi-agent parallel workflow runtime
Evidence: User turn hangs indefinitely when one delegated research agent stalls on a slow endpoint.
