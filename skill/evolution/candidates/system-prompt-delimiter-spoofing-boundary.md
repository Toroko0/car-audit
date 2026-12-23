# Candidate: Delimiter Spoofing Breaking System Prompt Isolation

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Wrapping untrusted user input in static XML or markdown fences lets crafted input inject the closing delimiter and escape into system instructions. Use separate API message roles and escape or randomize boundary delimiters.
Source Context: Enterprise assistant prompt architecture audit
Evidence: OWASP LLM01 documents direct and indirect prompt injection bypassing static instruction boundaries when untrusted input is concatenated without isolation.
