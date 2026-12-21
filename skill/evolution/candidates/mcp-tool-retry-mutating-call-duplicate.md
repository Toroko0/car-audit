# Candidate: MCP Server Tool Call Missing Retry Safety Flag
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Retrying non-idempotent MCP tool calls automatically after network timeouts executes duplicate external side effects. Require idempotency keys or explicit read-only annotations before enabling auto-retry.
Source Context: Agent MCP tool orchestration runtime
Evidence: Transient timeout causes an automated agent to post two identical outbound webhook updates.
