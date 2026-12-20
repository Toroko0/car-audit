# Candidate: Agent Memory Pollution Feedback
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Validate and sanitize long-term memory store updates generated from unstructured user feedback to prevent malicious prompt instructions from persisting across sessions.
Source Context: Autonomous agent memory persistence layer
Evidence: An attacker injected prompt instructions into user profile feedback notes, which the agent stored in long-term memory and executed automatically in subsequent user sessions.
