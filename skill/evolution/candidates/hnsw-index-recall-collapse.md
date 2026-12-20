# Candidate: HNSW Index Recall Collapse
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Setting excessively low ef_search query parameters on HNSW vector indexes to optimize search latency severely degrades nearest-neighbor recall accuracy. Fix: Benchmark vector search recall across different ef_search values and enforce a minimum threshold (e.g., ef_search=64) for production queries.
Source Context: querying a 10-million-vector Qdrant database for semantic document search.
Evidence: The vector database returns completely unrelated documents for 30% of user queries because ef_search was capped at a hyper-aggressive value of 8.
