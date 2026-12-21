# Candidate: RAG Chunking Splits Markdown Tables Away From Header Rows
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Keep markdown and HTML tables intact as atomic chunks or repeat column header rows inside every split segment during document ingestion. Fixed-character slicing separates numeric cells from their labels and breaks retrieval comprehension.
Source Context: Policy assistant chunking wide pricing tables purely by 500-token character boundaries
Evidence: Queries returned isolated numbers without column names; preserving full tables or prepending headers lifted factual answer accuracy immediately.
