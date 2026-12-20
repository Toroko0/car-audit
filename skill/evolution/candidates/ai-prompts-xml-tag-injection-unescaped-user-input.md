# Candidate: Unescaped Delimiter Tags Enabling Prompt Breakout
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Wrapping untrusted user text inside XML delimiters without escaping closing tags lets attackers inject the closing tag and break out into instruction space. Escape delimiter tags in user text or isolate untrusted content in a separate user-role message.
Source Context: Prompt engineering with XML delimiters
Evidence: Inputs containing a literal closing tag prematurely terminate the data block and override downstream prompt instructions
