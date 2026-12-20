# Candidate: OpenAPI Nullable vs Optional Property Deserialization Ambiguity

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Schema deserializers confusing missing optional fields with explicit null JSON properties overwrite database values with nulls during partial updates. Use explicit tri-state wrappers in DTO mapping.
Source Context: REST API DTO deserializer handling partial PATCH updates
Evidence: Omitting a field in PATCH body sent explicit null to database column, erasing user data.
