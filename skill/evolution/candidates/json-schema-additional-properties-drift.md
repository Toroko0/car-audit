# Candidate: Omitting additionalProperties False Allows Hallucinated Keys
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When defining JSON schemas for strict structured-output generation, explicitly set additionalProperties to false on every object node. Without it, models insert plausible extra fields that silently pass loose parsers or crash strict downstream deserializers.
Source Context: Structured extraction pipeline feeding LLM JSON responses into typed backend validators
Evidence: Model outputs began emitting an undeclared confidence_note property during edge cases, breaking strict deserializer validation until additionalProperties was locked to false at every object level.
