# Candidate: Memory Fragmentation
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Monitor activedefrag and memory fragmentation ratios in Redis when frequently updating varying-sized strings.
Source Context: Session storage cache
Evidence: Redis consumed 4GB of RAM despite dataset size being 1GB due to severe allocator fragmentation.
