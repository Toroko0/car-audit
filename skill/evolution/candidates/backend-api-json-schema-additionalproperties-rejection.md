# Candidate: JSON Schema AdditionalProperties False Strict Rejection

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Setting additionalProperties to false in root OpenAPI request schemas rejects requests from updated clients sending new forward-compatible fields. Allow unknown properties or use versioned schema validation.
Source Context: OpenAPI request payload validation schema
Evidence: Updated mobile app adding a client metric field failed API validation with additionalProperties error on legacy server.
