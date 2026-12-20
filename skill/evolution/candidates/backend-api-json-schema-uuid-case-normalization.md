# Candidate: JSON Schema UUID Format Lowercase Strict Validation Failure

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Standard JSON Schema uuid format validators rejecting uppercase hex characters fail on valid client UUIDs generated in uppercase by legacy systems. Normalize UUID string parameters to lowercase prior to validation.
Source Context: REST API request payload UUID format validator
Evidence: Valid uppercase UUID string from Windows client failed API schema validation with format uuid error.
