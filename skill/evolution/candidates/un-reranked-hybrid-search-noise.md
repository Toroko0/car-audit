# Candidate: Un-Reranked Hybrid Search Noise
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Merging BM25 keyword search results with dense vector embeddings via simple reciprocal rank fusion without a cross-encoder reranker passes noisy, irrelevant context to LLMs. Fix: Pass top-50 candidate results from hybrid search through a cross-encoder reranking model (like Cohere Rerank) before selecting top-5 prompts.
Source Context: retrieving relevant internal Wiki articles for a customer support agent assistant.
Evidence: The LLM generates hallucinated answers because top vector matches contain high keyword overlap but lack semantic relevance to the query.
