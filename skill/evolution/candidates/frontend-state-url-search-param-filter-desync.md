# Candidate: React Router URL Search Parameter In-Memory State Desync

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Storing filter or pagination state in React component state instead of URL search parameters loses filter context on page refresh and social sharing. Synchronize interactive filter state bi-directionally with URL query parameters.
Source Context: Single Page Application router search params hook
Evidence: Copying and sharing page URL lost all 4 applied data table filters for secondary users.
