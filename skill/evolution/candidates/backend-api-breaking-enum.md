# Candidate: Breaking API Enum Additions
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Treat adding new values to an existing enum as a breaking change for statically typed API clients.
Source Context: REST API payload response
Evidence: Mobile clients crashed parsing the response because a new "PENDING" status was added to the order state enum.
