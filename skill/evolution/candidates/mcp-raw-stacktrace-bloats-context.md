# Candidate: MCP Error Responses Return Raw Stack Traces to Agent Context
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Return concise, structured error codes and actionable next-step hints from MCP tools rather than raw multi-page exception stack traces. Verbose tracebacks bloat agent context windows and leak internal file paths unnecessarily.
Source Context: Custom tool server forwarding raw framework tracebacks straight into agent tool outputs
Evidence: Unbounded stack traces consumed thousands of tokens per failed call; mapping exceptions to compact structured error messages improved agent recovery speed cleanly.
