# Candidate: Strict Structured Outputs Require Nullable Required Keys and Refusal Handling
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When `strict: true` JSON Schema decoding is enabled, set `additionalProperties: false` on every object, list every property in `required` (using nullable unions for optional fields), and explicitly branch on `refusal` before parsing output JSON.
Source Context: LLM extraction pipeline using strict JSON Schema response format
Evidence: Omitting `additionalProperties: false` or optional keys from `required` causes API validation failures, while ignoring `refusal` triggers JSON parse crashes on policy-blocked replies.
