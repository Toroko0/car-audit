# Candidate: RAG Pipelines Index Boilerplate Navigation Chrome Into Vectors
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Strip repeating site headers, footers, cookie banners, and sidebar navigation links before chunking and embedding web documents. Embedding page chrome pollutes top-K retrieval with irrelevant duplicate snippets across every query.
Source Context: Knowledge-base indexer ingesting raw HTML pages without main-content extraction
Evidence: Nearly half of retrieved chunks for technical queries contained shared footer text; extracting only main article DOM nodes improved retrieval precision noticeably.
