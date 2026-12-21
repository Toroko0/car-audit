# Candidate: Hybrid RAG Merges Dense and BM25 Scores Without Rank Fusion
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Combine dense vector similarity and lexical keyword scores using Reciprocal Rank Fusion or calibrated normalization rather than summing raw unscaled scores. Raw cosine similarity and BM25 ranges differ wildly and let one retriever dominate blindly.
Source Context: Enterprise search pipeline adding unnormalized BM25 scores directly to cosine vectors
Evidence: Keyword hits overwhelmed semantic matches completely until switching to Reciprocal Rank Fusion balanced top-K relevance cleanly.
