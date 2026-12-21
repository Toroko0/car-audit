# Candidate: RAG Vector Store Mixing Embedding Model Versions
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Writing embeddings from a new model release into an existing index populated by an older model breaks vector space alignment and degrades retrieval relevance sharply. Rebuild into a versioned collection and swap atomically.
Source Context: RAG embedding model upgrade migration
Evidence: Search quality plunges on older archived docs immediately after switching the ingest embedder.
