# Candidate: Suspense Request Waterfall
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Initiate data fetching outside or high up in the component tree to prevent sequential loading waterfalls when multiple Suspense boundaries are nested.
Source Context: React concurrent mode loading
Evidence: The page took 6 seconds to load because the profile header fetch blocked the subsequent profile feed fetch due to nested Suspense boundaries.
