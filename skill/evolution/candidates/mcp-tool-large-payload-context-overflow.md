# Candidate: MCP Tool Large Payload Context Overflow
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning unbounded database rows or full log files directly from a tool response overflows the model context window and drops earlier instructions; cap tool output size with pagination cursors and return concise summaries plus next-page tokens.
Source Context: Agentic tool server query execution handler
Evidence: A single broad search tool call returned hundreds of kilobytes of JSON, evicting the system prompt and halting task reasoning.
