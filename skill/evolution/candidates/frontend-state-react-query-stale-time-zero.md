# Candidate: React Query Default StaleTime Zero Network Storm

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Leaving React Query staleTime at default 0 causes redundant background refetches on every component mount and window focus. Set explicit staleTime for data that changes infrequently.
Source Context: React Query server state management hook
Evidence: Tabbing between window views triggered 50 unnecessary API refetches per minute for static reference data.
