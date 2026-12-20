# Candidate: Fixed Token Chunking Drops Table Headers in RAG
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting Markdown or HTML tables with fixed-token sliding windows separates data rows from their header row so retrieved chunks lose column semantics. Parse on structural boundaries and prepend the table header row to every derived chunk.
Source Context: retrieval augmented generation ingestion pipeline
Evidence: Retrieving rows from multi-row specification tables without column headers causes models to misattribute numeric values across adjacent columns.
