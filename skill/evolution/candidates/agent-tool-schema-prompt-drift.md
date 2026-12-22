# Candidate: Silent Tool Schema Drift From Prompt Instructions
Target: playbooks/technology/ai-and-prompts/agents-and-tool-use.md
Rule: When parameter formats change in prose instructions without updating the formal JSON tool schema, models emit conflicting arguments and fail validation; treat the tool schema as the single source of truth and test calls in CI.
Source Context: Tool-calling workflow updated to require ISO date strings in prompt text while schema allowed free text
Evidence: Retry loops spiked until the schema regex pattern and description matched the prompt constraint.
