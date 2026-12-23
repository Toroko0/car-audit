# Candidate: UTF-8 Byte Length vs String Length Chunk Overflow

Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Sizing retrieval chunks by UTF-16 code units instead of UTF-8 bytes or token counts overflows downstream embedding limits on multilingual text. Measure chunk size with a UTF-8 encoder and split on sentence boundaries.
Source Context: Multilingual retrieval pipeline chunking audit
Evidence: TextEncoder encodes strings to UTF-8 byte arrays where non-ASCII characters take 2 to 4 bytes each, exceeding naive character-length budgets.
