# Candidate: Multi-Agent Handoff Loops Without Hop Budget
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Allowing peer agents to delegate tasks back and forth without a maximum hop counter or cycle detector causes infinite token-burning loops. Enforce a strict max-hops limit and pass a visited-agent trace on every handoff.
Source Context: Multi-agent orchestration pipelines
Evidence: Supervisor and worker agents ping-pong ambiguous subtasks indefinitely until context or billing limits trip
