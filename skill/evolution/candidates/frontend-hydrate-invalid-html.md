# Candidate: Invalid HTML Nesting
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Ensure strict HTML semantics on the server (e.g., never nest a `<div>` inside a `<p>`), because the browser automatically corrects it, breaking React's hydration map.
Source Context: Rich text rendering
Evidence: React threw a catastrophic hydration error and remounted the entire page because the browser automatically closed an invalid `<p>` tag.
