# Candidate: RAG Chunking Without Overlap Splits Negations
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Fixed-token chunking with zero overlap can sever negations or qualifications from the subject clause so retrieval returns only the affirmative half. Split on sentence or semantic boundaries with 10 to 20 percent overlap and prepend parent section headings to each chunk.
Source Context: enterprise document retrieval pipeline
Evidence: Splitting a policy paragraph between the subject clause and an exception clause caused retrieved top-k chunks to omit the exception and invert the synthesized answer.
