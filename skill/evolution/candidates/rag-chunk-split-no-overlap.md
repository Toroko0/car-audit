# Candidate: RAG Chunk Boundary Splitting Key Definitions
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Splitting long documents on rigid character counts with zero overlap separates headings from exceptions and breaks retrieval completeness. Split on semantic section boundaries with small sliding overlap.
Source Context: Document ingestion pipeline for RAG search
Evidence: Assistant retrieves a rule body without its negating exception located in the adjacent chunk.
