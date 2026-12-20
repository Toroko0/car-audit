# Candidate: MCP Tool Errors Returning Generic Strings Without Retry Hint
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning vague failure text like failed to execute from an MCP tool gives the calling model zero signal on whether the error is transient rate-limiting, invalid input, or a permanent permission denial, causing pointless retry loops. Return structured error payloads distinguishing retryable faults from caller fixes with actionable messages.
Source Context: model context protocol error handling
Evidence: Agents repeat identical failing tool calls whenever error strings omit whether input correction or backoff is needed.
