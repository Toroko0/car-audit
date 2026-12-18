# Candidate: FastAPI Query Parameter List Coercion Type Bypass

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Passing single query string parameters without explicit type constraints in FastAPI or Pydantic coerces raw scalar strings into single-element lists without schema validation. Define explicit Query constraints or list schema validation on query parameters.
Source Context: FastAPI REST API query parameter schema parser
Evidence: Unconstrained query parameter items=foo parses as list ['foo'] bypassing string pattern validators.
