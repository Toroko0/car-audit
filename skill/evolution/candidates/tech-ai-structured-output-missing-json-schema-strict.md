# Candidate: Structured Output Prompt Relying on Prose JSON Instructions
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When an LLM pipeline requests JSON via prompt prose alone without schema-constrained decoding or parser validation, markdown fences and trailing commas break downstream callers; enforce strict JSON schema mode and validate before use.
Source Context: LLM extraction pipeline review
Evidence: Downstream JSON parsers threw syntax errors on markdown-wrapped responses from prose-only prompts.
