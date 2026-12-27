# Candidate: Agent Retry Loop Without Total Step Budget
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: When tool-using agents retry failing actions without an explicit max-step cap and error backoff, transient failures trigger runaway token spend; enforce a hard iteration limit and surface a clean partial status.
Source Context: Autonomous workflow runner stuck repeating a rate-limited search call across twenty turns
Evidence: Capping total loop turns to six with structured failure handoff eliminated runaway execution costs.
