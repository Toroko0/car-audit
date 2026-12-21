# Candidate: MCP Tool Argument Passing Unescaped Shell Strings
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Concatenating LLM-supplied tool parameters directly into shell command strings lets indirect prompt injection execute arbitrary commands. Pass typed argument arrays without shell invocation and validate allowed patterns.
Source Context: MCP tool server command execution safety
Evidence: Quoted filename containing shell metacharacters triggers unintended command execution.
