# Candidate: Large Bundle Import
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Import specific utility functions instead of the entire library to enable effective tree-shaking.
Source Context: Utility functions file
Evidence: The main bundle size increased by 70KB because of a named import from the root.
