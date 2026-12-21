# Candidate: Agent Loops Re-Execute Non-Idempotent Tools After Network Timeout
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Attach caller-supplied idempotency keys to state-mutating MCP tool calls and verify remote state before retrying after ambiguous transport timeouts. Blind tool retries duplicate created issues, emails, or billing records silently.
Source Context: Automated assistant invoking external ticket-creation tools over intermittent links
Evidence: A timed-out HTTP call had already succeeded upstream and produced duplicate tickets upon retry; adding idempotency keys and pre-retry lookup eliminated duplicate mutations.
