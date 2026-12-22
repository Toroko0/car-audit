# Candidate: Structured Outputs Missing Enum Fallback Cause Retry Loops
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Restricting a classification schema to a closed enum list with no explicit unknown or other bucket forces models to shoehorn out-of-distribution inputs into wrong categories or fail validation retries repeatedly. Always include an explicit fallback label such as unknown alongside a brief reason field.
Source Context: LLM classification pipeline using JSON schemas
Evidence: Adding an explicit unknown category stopped forced misclassifications and surfaced unmapped input classes for review.
