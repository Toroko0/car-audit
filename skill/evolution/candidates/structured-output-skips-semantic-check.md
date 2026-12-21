# Candidate: Structured Outputs Skip Post-Parse Semantic Range Validation
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Validate semantic business constraints such as valid date ordering, positive currency amounts, and referential ID existence after JSON schema parsing succeeds. Schema-valid LLM outputs can still carry logically impossible field combinations.
Source Context: AI invoice parser enforcing JSON field types without checking start-before-end date invariants
Evidence: Extracted line items passed schema validation despite negative totals; adding post-parse invariant assertions caught logical hallucinations cleanly.
