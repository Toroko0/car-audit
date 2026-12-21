# Candidate: RAG Retrieval Setting Top-K Too High
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Passing twenty loosely matched retrieval chunks into prompts buries key exceptions in noisy context and degrades factual accuracy. Tune smaller top-k values paired with lightweight reranking.
Source Context: RAG retrieval relevance tuning pipeline
Evidence: Precision drops after raising chunk count from five to twenty on multi-policy questions.
