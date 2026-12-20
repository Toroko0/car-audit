# Candidate: Array Query Parameter Parsing Mismatch
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Passing array values in REST query parameters without defining serialization styles causes client server parsing errors -> Specify explicit OpenAPI query array serialization styles like explode matrix.
Source Context: REST API filter parameters accepting multiple select options
Evidence: OpenAPI client generators format array parameters as repeat keys whereas framework middleware expects comma separated strings
