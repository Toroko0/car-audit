# Candidate: Persona Prompt Drift Over Long Multi-Turn Conversations
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Placing critical tone and safety constraints only at the top of a system prompt weakens adherence as multi-turn conversation history grows longer. Re-anchor essential formatting rules and hard constraints near the active turn boundary and summarize aged turns cleanly.
Source Context: long-running conversational assistant design
Evidence: Multi-turn sessions exceeding thirty exchanges dropped early formatting constraints until concise boundary reminders were reintroduced.
