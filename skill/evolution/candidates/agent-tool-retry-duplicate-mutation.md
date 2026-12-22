# Candidate: Tool-Use Agents Retrying Non-Idempotent Calls Duplicate Mutations
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Retrying timed-out mutating tool calls automatically without an idempotency key causes agents to send duplicate emails, create duplicate tickets, or charge invoices twice when the original request succeeded slowly. Require idempotency keys on all write tools and surface prior-result lookup endpoints before retry.
Source Context: agentic workflow tool execution
Evidence: Transient gateway timeouts during agent write calls triggered duplicate downstream records until idempotency tokens were enforced.
