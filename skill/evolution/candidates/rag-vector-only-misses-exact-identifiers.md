# Candidate: Single-Metric Embedding Retrieval Misses Exact Identifier Lookups
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Relying strictly on dense vector similarity search misses exact error codes, SKUs, and acronyms that carry little semantic neighborhood closeness. Combine lexical BM25 keyword search with vector embeddings using reciprocal rank fusion for hybrid retrieval.
Source Context: technical documentation RAG search
Evidence: Queries containing exact hex error codes failed top-k vector recall until hybrid lexical-plus-vector fusion was enabled.
