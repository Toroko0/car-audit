# Candidate: MCP Tool Execution Errors via isError vs Protocol Errors
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Return tool execution failures (invalid arguments, upstream failures, domain rejections) with `isError: true` and human-readable `content` instead of JSON-RPC protocol errors so agents can self-correct; exempt `isError: true` payloads from `outputSchema` validation.
Source Context: MCP server tool handler returning typed `structuredContent`
Evidence: Clients treat JSON-RPC errors as transport failures and skip agent retry logic, while validating error text against `outputSchema` rejects valid error responses.
