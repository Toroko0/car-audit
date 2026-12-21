# Candidate: MCP Tool Descriptions Missing Input Constraints Cause Bad Calls
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Document exact valid enum values, unit formats, and maximum page limits directly inside each MCP tool parameter schema description. Vague parameter docs force agents into trial-and-error calls that waste turns and trigger API errors.
Source Context: Tool server exposing a date-range query parameter without specifying ISO format or range cap
Evidence: Agent invocations repeatedly failed with invalid-format errors until explicit format examples and range caps were added to the tool schema description.
