# Candidate: Uncalibrated Similarity Thresholds Across Embedding Models
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Reusing a fixed similarity score threshold after switching embedding models or adding a cross-encoder reranker drops relevant context or admits noise because score distributions differ across models. Calibrate thresholds per model on an evaluation set or use relative top-k cutoffs.
Source Context: Retrieval pipeline migration between embedding or reranker models
Evidence: Bi-encoder cosine scores and cross-encoder logits span incompatible ranges, breaking static cutoffs
