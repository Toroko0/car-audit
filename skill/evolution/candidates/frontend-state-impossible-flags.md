# Candidate: Impossible UI States
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use discriminated unions or state machines instead of multiple boolean flags to prevent impossible overlapping UI states.
Source Context: Data fetching component state
Evidence: The UI simultaneously displayed a loading spinner and a fatal error message because both booleans were true.
