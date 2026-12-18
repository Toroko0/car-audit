# Candidate: OpenAPI AnyOf Schema Validation Regex ReDoS

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Validating nested string pattern formats across multiple anyOf OpenAPI schemas without catastrophic backtracking guards causes CPU saturation when parsing adversarial strings.
Source Context: Ingress API gateway validating incoming JSON payloads against OpenAPI specs
Evidence: Gateway CPU spikes to 100% and freezes for 15 seconds when validating non-matching payload string against regex
