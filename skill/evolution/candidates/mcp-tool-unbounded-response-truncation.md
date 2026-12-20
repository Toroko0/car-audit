# Candidate: MCP Server Returning Unbounded Payloads Exhausts Context Window
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning raw full-table database rows or unpaginated API dumps from a tool handler blows past model context limits and degrades downstream reasoning accuracy. Enforce server-side pagination, explicit field projection, and hard byte caps with clear truncation summaries on every tool response.
Source Context: model context protocol tool server design
Evidence: Single list queries returning thousands of JSON lines displace system instructions and earlier task state from the active context window.
