# Candidate: OpenAPI Enum Extension Unknown Value Deserialization Crash

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Strict enum deserializers throwing exceptions on unrecognized string enum values break backwards compatibility when backend services add new enum options. Map unknown enum values to an UNKNOWN fallback state.
Source Context: Client SDK enum deserializer parsing API responses
Evidence: Server adding new status enum value UNCHECKED crashed legacy mobile apps during JSON parsing.
