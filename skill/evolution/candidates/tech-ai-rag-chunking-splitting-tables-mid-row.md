# Candidate: RAG Chunking Splitting Markdown Tables Mid-Row
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When a fixed-character text splitter slices markdown tables or code blocks mid-row without preserving headers, retrieved chunks lose column context and cause hallucinations; use structure-aware chunking that repeats table headers per split.
Source Context: RAG retrieval quality audit
Evidence: Financial and spec lookups hallucinated column values when table rows were detached from headers.
