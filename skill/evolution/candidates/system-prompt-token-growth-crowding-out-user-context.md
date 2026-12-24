# Candidate: Bloating system instructions past the budget needed for user input and output

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Accumulating edge-case prose inside a system prompt leaves less usable context window for long user documents and silently truncates recent turns. Enforce a fixed token cap on system instructions and move rare reference rules into on-demand retrieval.
Source Context: Prompt architecture review for a multi-turn enterprise assistant
Evidence: AI risk management guidance recommends defining operational boundaries and monitoring prompt degradation over time.
