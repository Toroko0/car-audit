# Candidate: Prompt Injection Escaping
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Injecting untrusted user input directly into a prompt template without delimiters allows attackers to override system personas. Fix: Enclose all user inputs within strict xml tags and instruct the model to ignore commands inside them.
Source Context: processing user comments for sentiment analysis and summarization.
Evidence: The model ignores its core directive and outputs an unauthorized response injected by the user.
