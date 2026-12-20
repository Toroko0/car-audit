# Candidate: LLM System Prompt Leakage Delimiter
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Strip or escape internal system prompt delimiter tags from user inputs to prevent prompt injection attacks designed to extract hidden system instructions.
Source Context: Chat application API endpoint processing user messages
Evidence: Users extracted proprietary system prompt instructions by injecting fabricated closing tags (`</system>`) followed by commands demanding system instruction output.
