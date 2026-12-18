# Candidate: Client-Rendered LCP Element
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Ensure the Largest Contentful Paint (LCP) element (like a hero image or text) is present in the initial HTML payload (SSR) rather than requiring JavaScript to render.
Source Context: React Single Page Application
Evidence: The LCP was delayed by 3 seconds because the hero image only rendered after React booted and ran a GraphQL query.
