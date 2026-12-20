# Candidate: LLM Tool Calling Infinite Recursion
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Enforce maximum recursion depth limits and cycle detection on autonomous agent tool-calling loops to prevent infinite self-referential tool execution storms.
Source Context: Autonomous LLM agent execution framework runtime
Evidence: An agent entered an infinite tool-calling loop where it repeatedly queried the same lookup tool with identical arguments for 4 hours, exhausting API token budgets.
