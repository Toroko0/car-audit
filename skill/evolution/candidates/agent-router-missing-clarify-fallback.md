# Candidate: Agent Skill Routers Missing Fallback Path for Ambiguous Prompts
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Forcing every incoming user prompt into one narrow specialized workflow without an explicit clarify-or-general fallback triggers brittle tool execution on underspecified requests. Define a confidence threshold and ask one targeted clarifying question before executing irreversible actions.
Source Context: agent skill routing fallback design
Evidence: Underspecified requests trigger wrong specialized workflows whenever routers lack a clarifying fallback path.
