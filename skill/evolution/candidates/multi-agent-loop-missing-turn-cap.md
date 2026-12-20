# Candidate: Multi-Agent Loops Missing Hard Max-Turn Termination Cap
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Allowing autonomous agent-to-agent delegation loops to exchange messages until both agree they are done risks runaway token burn whenever two agents enter polite critique cycles. Enforce a hard max-turn budget, detect repeated states, and escalate gracefully to a fallback summary when limits hit.
Source Context: autonomous multi-agent loop guardrails
Evidence: Unbounded critic-writer loops exhaust API budgets without converging on improved outputs.
