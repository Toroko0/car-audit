# Candidate: REST JSON Merge Patch Null vs Omitted Field Ambiguity

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Using standard JSON deserializers for RFC 7396 application/merge-patch+json handlers without distinguishing explicit null from omitted fields causes accidental deletion of missing payload fields during resource partial updates.
Source Context: REST API resource update endpoint handling partial updates
Evidence: Optional fields omitted by client are parsed as null and cleared in database during partial updates
