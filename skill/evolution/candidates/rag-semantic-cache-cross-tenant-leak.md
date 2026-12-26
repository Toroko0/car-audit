# Candidate: Semantic Cache Returning Wrong Tenant Answer
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When caching RAG completions by prompt similarity alone, answers grounded in one customer's documents can be served to another user; always namespace cache keys by tenant ID and access permissions.
Source Context: Multi-tenant assistant deployment introducing semantic caching to lower inference latency
Evidence: Two accounts asking identical policy questions briefly received overlapping snippets before tenant scoping was added.
