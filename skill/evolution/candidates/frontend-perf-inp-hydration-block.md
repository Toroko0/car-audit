# Candidate: Hydration Blocking Interaction
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use selective or progressive hydration frameworks to prioritize interactivity on visible components before executing heavy JavaScript bundles.
Source Context: SSR React application
Evidence: The page looked fully loaded, but tapping the mobile menu button did nothing for 3 seconds while React hydrated the entire DOM.
