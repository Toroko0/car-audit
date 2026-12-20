# Candidate: GraphQL Unintentional Overfetching
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Request only the strictly necessary fields in GraphQL queries rather than broadly selecting massive nested objects.
Source Context: Dashboard overview query
Evidence: A simple list view downloaded 5MB of unused nested relation data, slowing down mobile connections.
