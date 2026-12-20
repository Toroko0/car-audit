# Candidate: AI Agent Tool Authorization Bypass Prevention
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Unauthenticated agent tool execution permits privilege escalation; enforce cryptographically signed capability tokens per invocation.
Source Context: autonomous agent runner dispatching raw function calls
Evidence: Agent invoked unauthorized system command via unvalidated tool registration payload
