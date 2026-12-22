# Candidate: RAG Chunk Boundary Table Header Loss
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting markdown or PDF tables strictly by token count strips column headers from continuation chunks, causing retrieved rows to lose semantic meaning; preserve table headers on every split chunk or serialize rows as self-contained key-value records.
Source Context: Retrieval-augmented generation document ingestion pipeline
Evidence: Questions querying values in lower rows of a long pricing table returned wrong columns because the header row remained only in the unretrieved first chunk.
