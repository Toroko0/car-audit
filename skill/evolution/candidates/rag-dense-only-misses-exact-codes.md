# Candidate: RAG Retrieval Without Reciprocal Rank Fusion Drops Exact Matches
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Relying purely on dense vector embeddings fails on rare identifiers, error codes, and exact part numbers that lack smooth semantic similarity neighborhoods. Combine sparse lexical search such as BM25 with dense vector retrieval using reciprocal rank fusion before final reranking.
Source Context: hybrid retrieval augmented generation search
Evidence: Exact error codes and SKU lookups miss top-k context slots under embedding-only search despite appearing verbatim in the corpus.
