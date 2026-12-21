# Candidate: Structured Output Schema Changed Without Client Version
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Renaming required structured JSON output fields without versioning the contract silently breaks consumers running older parser code. Keep additive backward-compatible fields or version schema identifiers explicitly.
Source Context: LLM structured JSON contract evolution
Evidence: Automated intake service throws key-not-found exceptions after a prompt schema tweak.
