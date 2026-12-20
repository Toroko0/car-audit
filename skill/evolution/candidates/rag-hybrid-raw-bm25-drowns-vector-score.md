# Candidate: RAG Hybrid Search Omits Reciprocal Rank Fusion Normalization
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Adding raw BM25 lexical scores directly to cosine similarity vectors lets unbounded term-frequency scores drown out semantic matches on long queries. Combine heterogeneous retrieval rankings using rank-based fusion or calibrated min-max normalization before selecting top chunks.
Source Context: Hybrid keyword and vector retrieval ranking pipeline
Evidence: Exact keyword matches with high raw BM25 scores consistently displace relevant paraphrased documents from the context window.
