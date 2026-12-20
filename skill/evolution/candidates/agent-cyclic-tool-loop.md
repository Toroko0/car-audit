# Candidate: Agent Cyclic Tool Loop
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Allowing an autonomous agent to execute tool calls without enforcing backoff strategies or max-turn limits leads to infinite loops when a tool repeatedly returns recoverable errors. Fix: Enforce a strict maximum iteration depth (e.g., max 5 turns per tool call) and halt execution with a structured fallback prompt if errors persist.
Source Context: running an autonomous agent that searches internal knowledge bases for user queries.
Evidence: The agent makes 50 consecutive API requests calling the same search tool with minor typo variations after receiving 'No results found'.
