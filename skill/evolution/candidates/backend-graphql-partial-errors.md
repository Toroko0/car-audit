# Candidate: Unhandled Partial Failures
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Design GraphQL mutation payloads to return a structured list of user errors rather than failing the entire request at the top level.
Source Context: Bulk upload mutation
Evidence: A bulk user creation mutation completely failed because a single email address in the 100-item array was invalid.
