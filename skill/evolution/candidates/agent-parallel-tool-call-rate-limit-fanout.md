# Candidate: Unbounded Parallel Tool Calls Exhaust Downstream Rate Limits
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Allowing a model to emit unrestricted parallel tool calls in a single turn fans out simultaneous requests that trip downstream rate limits or lock contention. Cap per-turn parallel tool execution concurrency in the host orchestrator and queue excess calls with backoff.
Source Context: Tool-calling agent host invoking external REST and database MCP tools
Evidence: A single multi-item prompt emits 25 concurrent tool calls in one turn, triggering HTTP 429 failures across downstream APIs lacking host concurrency caps.
