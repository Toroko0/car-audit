# Candidate: Unbounded Multi-Agent Handoffs Cause Circular Delegation Loops
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Allowing peer agents to delegate tasks back and forth without a hop counter or shared terminal state creates infinite retry loops that burn token budgets silently. Enforce a strict max-handoff limit, track visited agent IDs per task, and escalate to a coordinator fallback on cap breach.
Source Context: multi-agent workflow orchestration
Evidence: Two specialized agents repeatedly bounced an ambiguous ticket between each other until a hard hop budget halted execution.
