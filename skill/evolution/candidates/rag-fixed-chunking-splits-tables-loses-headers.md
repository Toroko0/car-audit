# Candidate: RAG Fixed-Size Chunking Splits Markdown Tables Without Headers
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting structured documents strictly by fixed token count slices Markdown tables mid-row, stripping column headers from downstream chunks and causing retrieval answers to misalign values. Use structure-aware splitters that preserve table headers inside every child chunk.
Source Context: Enterprise document retrieval pipeline indexing specification tables
Evidence: Queries targeting rows in the second half of a pricing table return swapped column numbers because the chunk lacks the header row.
