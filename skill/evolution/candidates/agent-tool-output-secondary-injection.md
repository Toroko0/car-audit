# Candidate: Agent Tool Output Secondary Injection
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Sanitize raw string outputs returned by external tool executions before re-injecting them into conversation context windows to prevent secondary prompt injection vectors.
Source Context: Autonomous agent handling raw tool execution results
Evidence: A database lookup tool returned a string containing prompt injection commands embedded inside a user record, which the model interpreted as system directives.
