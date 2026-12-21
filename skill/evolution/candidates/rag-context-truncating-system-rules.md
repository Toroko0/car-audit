# Candidate: RAG Context Window Truncating System Instructions
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Inserting unbounded retrieved chunks inside prompts without reserving fixed token budgets for system rules causes silent clipping of critical guardrails. Cap retrieval context size explicitly and place rules first.
Source Context: RAG prompt assembly budget manager
Evidence: Long search results push formatting instructions out of the context window on dense queries.
