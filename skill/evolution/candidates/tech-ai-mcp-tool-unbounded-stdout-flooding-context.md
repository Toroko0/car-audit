# Candidate: MCP Tool Returning Unbounded Raw Logs Into Context
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: When an MCP or CLI tool returns raw multi-megabyte logs or full directory trees directly into the model context, token limits overflow and earlier instructions drop; truncate with head-tail caps and return a file path for inspection.
Source Context: Agent tool integration review
Evidence: Unbounded tool stdout exceeded context limits in a single call and broke multi-step reasoning.
