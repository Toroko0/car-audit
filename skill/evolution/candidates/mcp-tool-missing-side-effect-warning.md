# Candidate: MCP Tool Descriptions Missing Side-Effect Warnings Trigger Unintended Writes
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Describing a mutating tool with vague verbs like update or manage causes autonomous agents to invoke destructive writes during read-only exploratory turns. Document explicit side effects, idempotency, required confirmation flags, and dry-run modes directly in the tool schema description.
Source Context: agentic tool-calling orchestration
Evidence: Agents executing information-gathering queries invoked an unlabeled write endpoint until schema descriptions separated read and mutating actions.
