# Candidate: Fixed-Token Chunking Splitting Tables and Code Blocks
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting documents at rigid fixed-token boundaries slices through Markdown tables and code blocks, separating table rows from their column headers. Use structure-aware chunkers that preserve intact tables, headings, and fenced code blocks.
Source Context: Document ingestion for RAG pipelines
Evidence: Retrieval answers misread numeric table cells when header rows land in the preceding chunk
