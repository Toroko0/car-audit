# Candidate: Structured Output Enum Casing Mismatch
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Mixed-case JSON Schema enums cause models to normalize values to lowercase during sampling, breaking strict downstream deserializers; enforce canonical lowercase snake_case enums in the schema and validate enum membership case-sensitively before persisting.
Source Context: Structured extraction service feeding typed consumers
Evidence: An extraction schema defining HighPriority occasionally emitted highpriority under non-zero temperature, failing strict enum parsing in the consumer service.
