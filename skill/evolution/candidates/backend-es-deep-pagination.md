# Candidate: Deep Pagination Heap Exhaustion
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use search_after instead of from/size for deep pagination in Elasticsearch to prevent massive memory allocations.
Source Context: Search results API
Evidence: A bot querying page 5000 caused the node to run out of memory sorting 50,000 documents.
