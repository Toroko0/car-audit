# Candidate: Unbatched Concurrent Requests
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Enable query batching in GraphQL clients to consolidate multiple simultaneous component queries into a single network request.
Source Context: Complex dashboard rendering
Evidence: Rendering the page fired 15 distinct HTTP requests simultaneously, hitting browser connection limits.
