# Candidate: MCP Stdio Server Corrupting JSON-RPC With Stdout Logs
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Writing diagnostic logs or startup banners to stdout in an MCP stdio server corrupts the newline-delimited JSON-RPC stream and breaks client parsing. Route all server logs to stderr or a file, keeping stdout strictly for JSON-RPC messages.
Source Context: Local MCP server development using stdio transport
Evidence: Clients fail with JSON parse errors when non-JSON-RPC log lines appear on stdout
