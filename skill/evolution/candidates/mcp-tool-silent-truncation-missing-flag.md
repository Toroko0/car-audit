# Candidate: Silent MCP Tool Truncation Drops Downstream Records Without Warning
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning only the first page of a large query inside an MCP tool response with no total-count metadata or truncation flag causes agents to assume the partial list is exhaustive. Include explicit truncated boolean flags, total counts, and next-cursor tokens in every bounded list response.
Source Context: agentic MCP server tool design
Evidence: Agents missed matching records beyond page one until tool responses explicitly reported remaining counts and pagination cursors.
