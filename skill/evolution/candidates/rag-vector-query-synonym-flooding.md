# Candidate: RAG Vector Query Synonym Flooding
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Enforce minimum similarity score thresholds and query normalization in RAG retrieval pipelines to prevent synonym flooding from evicting legitimate context documents.
Source Context: Enterprise search retrieval-augmented generation engine
Evidence: Malicious documents flooded vector indices with redundant keyword synonyms, pushing out legitimate enterprise knowledge base chunks during top-K retrieval ranking.
