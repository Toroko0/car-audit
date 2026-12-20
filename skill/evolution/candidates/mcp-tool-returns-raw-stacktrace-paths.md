# Candidate: MCP Server Returns Unstructured Stack Traces Leaking Host Paths
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Forwarding raw exception tracebacks directly from an MCP tool handler into model context exposes local filesystem paths, environment details, and secrets while cluttering reasoning tokens. Sanitize tool errors into concise typed error codes and actionable messages before returning them.
Source Context: Custom MCP server tool error handling implementation
Evidence: Unhandled tool exceptions dump absolute server paths and stack frames straight back into client model conversations.
