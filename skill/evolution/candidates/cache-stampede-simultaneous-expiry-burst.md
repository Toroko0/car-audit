# Candidate: Cache Stampede Simultaneous Expiry Burst
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Assigning identical fixed TTLs to popular cache keys triggers simultaneous misses that overwhelm downstream databases on expiry; add randomized TTL jitter and single-flight request coalescing for hot key recomputation.
Source Context: Shared read-through application cache layer
Evidence: A batch warm-up set uniform one-hour expiry across thousands of catalog entries, causing recurring hourly database CPU spikes.
