# Candidate: AOF Disk I/O Blocking
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Configure Append-Only File (AOF) rewrite policies carefully on slow storage to prevent massive I/O spikes from blocking main thread operations.
Source Context: Redis AOF persistence on EBS
Evidence: All Redis operations paused for 3 seconds while the AOF rewrite aggressively flushed to a slow network-attached disk.
