# Candidate: MCP Tool Schema Optional Null Rejection
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Passing explicit null for optional tool parameters fails strict JSON schema validators that only accept omitted keys or typed values. Omit unset optional keys before dispatching tool calls.
Source Context: Agent tool invocation serialization
Evidence: Tool call returns invalid parameter error when an unused string filter is sent as null.
