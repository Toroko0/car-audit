# Candidate: RAG Answer Citing Unretrieved Memory Claims
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Asking assistants to answer strictly from retrieved docs without verifying cited chunk IDs against actual returned context lets models fabricate plausible source references. Post-check every citation ID against retrieved chunks.
Source Context: Citation-grounded RAG answer pipeline
Evidence: User clicks a quoted footnote linking to a document that never mentions the stated rule.
