# Candidate: MCP Tool Discovery Caching Stale Schemas
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Caching MCP tool manifests without a version or TTL refresh causes agents to call removed parameters after upstream server updates. Refresh tool definitions on session start or invalid-argument errors.
Source Context: Long-lived MCP client runtime configuration
Evidence: Agent fails repeated tool calls because a renamed argument stayed cached from an earlier deploy.
