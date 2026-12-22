# Candidate: RAG Unfiltered Metadata Cross-Tenant Leak
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Running semantic vector similarity search before applying strict tenant-ID metadata filters risks injecting another customer's documents into prompt context when embeddings match closely; enforce pre-filter authorization predicates inside every retrieval query.
Source Context: Multi-tenant enterprise RAG search service
Evidence: A retrieval test returned a semantically similar paragraph from a neighboring tenant namespace when filtering was applied only as a post-sort step.
