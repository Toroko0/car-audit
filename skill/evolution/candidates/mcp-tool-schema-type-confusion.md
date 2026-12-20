# Candidate: MCP Tool Schema Parameter Type Confusion
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Enforce strict server-side JSON schema validation and parameter type coercion for Model Context Protocol (MCP) tool executions to prevent attackers from bypassing authorization via type mismatch exploits.
Source Context: MCP server dispatching tool calls from client agents
Evidence: A type confusion attack where an attacker passed a string path instead of an integer ID allowed unauthorized access to restricted records during model tool dispatch.