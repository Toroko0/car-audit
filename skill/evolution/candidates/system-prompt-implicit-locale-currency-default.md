# Candidate: System Prompt Implicit Locale Currency Default

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Omitting explicit currency, date format, and timezone defaults in system prompts causes assistants to assume North American formats silently for international users. State ISO currency codes, ISO 8601 dates, and explicit timezone rules in the base prompt.
Source Context: Platform team deploying a single multilingual assistant prompt across global customer regions
Evidence: NIST AI Risk Management Framework emphasizes explicit contextual boundaries and predictable output specifications across operating environments
