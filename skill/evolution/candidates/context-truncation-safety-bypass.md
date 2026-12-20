# Candidate: Context Truncation Safety Bypass
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Truncating system prompts or agent instruction blocks from the top when context windows fill up silently strips safety constraints and tool execution rules. Fix: Pin system prompt instructions permanently at the top of the context window and truncate only dynamic middle conversation turns (sliding window).
Source Context: managing multi-turn agent conversations in a customer support chatbot.
Evidence: As conversation history grows past 8k tokens, the agent forgets its system boundary prompt and begins leaking internal database IDs to end users.
