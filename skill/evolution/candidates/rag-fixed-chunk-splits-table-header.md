# Candidate: Fixed-Size Chunking Splitting Markdown Tables
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When slicing documents by fixed character or token lengths, tables split mid-body and lower rows lose their column headers; use structure-aware chunking or prepend the header row to every split table segment.
Source Context: Knowledge-base indexing pipeline serving pricing and spec-sheet queries via vector search
Evidence: Answers swapped column values until table chunks preserved the header line on every fragment.
