# Candidate: Unbounded Subagent Retry Loops Exhaust Token Budgets
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: When an orchestrator re-invokes failing subagents without a hard retry ceiling and shared hop budget, transient tool errors trigger cascading re-delegation loops. Enforce a maximum retry count per delegated task and return structured failure diagnostics to the parent.
Source Context: Automated orchestration pipeline delegating validation tasks to parallel worker agents
Evidence: A downstream rate-limit error caused a worker to report incomplete status, triggering repeated fresh subagent spawns until the session budget tripped; capping retries at two attempts stopped the runaway loop cleanly.
