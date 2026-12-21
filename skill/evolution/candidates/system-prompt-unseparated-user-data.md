# Candidate: System Prompts Mixing Policy and User Data Enable Injection
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Keep privileged policy instructions strictly inside the system role message and wrap untrusted user or retrieved inputs inside explicit delimiter tags. Concatenating external documents straight into the system prompt lets malicious text override persona rules.
Source Context: Assistant backend interpolating scraped web text directly into its system instruction block
Evidence: A retrieved document containing override phrases altered assistant response tone and rules; isolating untrusted text inside clearly delimited user messages prevented instruction hijacking.
