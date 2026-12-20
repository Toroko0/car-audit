# Candidate: Dynamic Import Waterfall Delay

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Chaining sequential dynamic imports creates a deep network waterfall that delays Time to Interactive. Preload critical chunks or use Promise.all for parallel dynamic imports.
Source Context: JavaScript Bundling
Evidence: A Single Page Application takes 6 seconds to become interactive because three critical components are dynamically imported one after another in a dependent chain.
