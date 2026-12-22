# Candidate: MCP Tool Schema Description Drift
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Updating a tool JSON Schema without updating its natural-language description causes models to emit stale parameter shapes or omit newly required fields; generate descriptions and examples directly from the schema source and validate them together in integration checks.
Source Context: Tool-calling agent server using typed schemas
Evidence: After renaming a date parameter from start to start_date in the schema while leaving the prose description unchanged, repeated tool calls failed validation with missing required field errors.
