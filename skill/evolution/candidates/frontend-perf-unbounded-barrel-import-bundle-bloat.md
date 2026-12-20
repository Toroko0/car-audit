# Candidate: Un-tree-shaken Barrel Export Library Bundle Bloat

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Importing single functions from large library barrel exports without sub-path exports pulls entire unused library code into initial JS bundles. Import directly from specific sub-paths or enable module tree-shaking.
Source Context: Frontend bundler and icon library import optimizer
Evidence: Importing one icon from barrel index added 1.2MB of un-used icon code to main bundle.
