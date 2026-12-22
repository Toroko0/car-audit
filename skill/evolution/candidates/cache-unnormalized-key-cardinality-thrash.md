# Candidate: Unbounded Cache Key Cardinality Triggers Memory Thrashing
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Building cache keys from raw unnormalized query strings, user-agent headers, or full timestamps explodes unique key cardinality and collapses hit rates while evicting genuinely hot entries. Canonicalize parameter order, strip irrelevant tracking params, and cap key TTLs with explicit eviction metrics.
Source Context: application caching architecture
Evidence: Removing tracking parameters from HTTP cache keys restored high hit ratios and cut upstream database load noticeably.
