# Candidate: Dynamic Route Code Splitting Preload Waterfall Lag

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Lazy loading page route components with dynamic imports without preloading JavaScript chunks on link hover creates navigation delays. Add link hover or intent preloading for code-split route chunks.
Source Context: Single Page Application router code-splitting module
Evidence: User clicking lazy-loaded settings link waited 1.2s for JavaScript chunk fetch before page transition started.
