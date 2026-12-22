# Candidate: Hybrid Search RRF Default Window Size Limits Recall
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Set an explicit `rank_window_size` larger than final `size` (for example 50-100) on Reciprocal Rank Fusion retrievers and tune `rank_constant` deliberately; defaulting `rank_window_size` to `size` drops documents ranked just outside the top `size` in one leg before fusion.
Source Context: Hybrid BM25 and vector retrieval pipeline for RAG grounding
Evidence: With `size: 10` and no explicit `rank_window_size`, a relevant document ranked 12 in lexical search and 15 in vector search is excluded from both legs before RRF scoring.
