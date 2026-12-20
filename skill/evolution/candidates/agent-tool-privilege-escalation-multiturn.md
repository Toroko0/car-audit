# Candidate: Agent Tool Privilege Escalation MultiTurn
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Require explicit human confirmation before dispatching high-privilege tool calls within multi-turn agent sessions to prevent privilege escalation via spoofed user intent.
Source Context: Autonomous agent orchestrator executing database modification tools
Evidence: An attacker manipulated dialogue history across turns to trick the agent into executing unauthorized administrative database update tools without user approval.
