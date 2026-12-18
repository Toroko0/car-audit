# Candidate: Stop-the-World GC Pauses
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Keep Elasticsearch heap size under 32GB to maintain zero-based compressed oops and avoid massive stop-the-world garbage collection pauses.
Source Context: Search cluster configuration
Evidence: Nodes dropped out of the cluster repeatedly because 10-second GC pauses caused heartbeat timeouts.
