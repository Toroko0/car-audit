# Candidate: Mixed Embedding Model Versions in Same Index
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When upgrading embedding models incrementally without rebuilding existing vectors, query vectors live in a different semantic space than stored chunks; tag vectors with model version and re-index atomically before cutover.
Source Context: Vector search pipeline after an unannounced minor embedding endpoint migration
Evidence: Retrieval relevance collapsed for older documents until the entire collection was re-embedded together.
