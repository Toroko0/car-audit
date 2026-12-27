# Candidate: Unbounded Conversation History Blowing Context Window
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When multi-turn agents retain raw JSON payloads from every prior tool call, context fills rapidly and instruction adherence degrades; summarize old tool outputs to key fields and keep only recent turns verbatim.
Source Context: Long-running workflow agent dropping initial formatting rules after ten verbose API calls
Evidence: Summarizing stale tool outputs kept context compact and preserved system instruction fidelity.
