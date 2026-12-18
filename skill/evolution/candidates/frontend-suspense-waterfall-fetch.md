# Candidate: Suspense Data Waterfall
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid chaining multiple Suspense boundaries sequentially. Fetch all required data in parallel higher up the tree to prevent a stair-step loading waterfall.
Source Context: Dashboard with multiple widgets
Evidence: The page took 6 seconds to load because Widget B didn't start fetching data until Widget A completely finished suspending.
