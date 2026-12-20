# Candidate: MCP Tool Annotation Hints Treated as Security Boundary
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Treating MCP tool annotations such as readOnlyHint or destructiveHint as authoritative security boundaries lets untrusted servers mislabel mutating actions as safe and bypass confirmation. Treat annotations strictly as advisory hints and enforce host-side permission policies independently.
Source Context: model context protocol server integration
Evidence: MCP specification states tool annotations are untrusted hints unless obtained from a trusted server and must not be used alone for security decisions.
