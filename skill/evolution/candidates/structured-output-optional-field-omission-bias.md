# Candidate: Structured Output Optional Fields Encourage Silent Omission
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Defining core extraction fields as optional in a JSON schema lets models omit uncertain keys completely instead of returning explicit null values, hiding missing data from downstream parsers. Mark core fields as required with nullable union types so absence is explicitly represented and auditable.
Source Context: automated extraction pipeline using JSON schema validation
Evidence: Under identical prompts, switching fields from optional to required nullable eliminated silent key omission and surfaced unparseable inputs as explicit null records.
