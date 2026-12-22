# Candidate: Structured Output Optional Field Nullability Drift
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Marking optional JSON schema fields without explicitly allowing null causes strict decoders to reject models that emit null for missing facts instead of omitting keys; define nullable unions clearly and strip null placeholders before validation.
Source Context: Structured extraction schema validation pipeline
Evidence: Extraction runs failed downstream validation whenever models emitted explicit null values for absent invoice discount fields.
