# Candidate: Vector Chunk Boundary Context Loss
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Splitting documents into fixed-token vector chunks without sentence boundary awareness or chunk overlap cuts key facts in half, destroying RAG context retrieval. Fix: Use semantic recursive character text splitters with a 20% chunk overlap to preserve full sentence context across chunk boundaries.
Source Context: building a RAG knowledge retrieval pipeline for technical PDF documentation.
Evidence: The vector search returns half a sentence missing the critical 'NOT' condition, causing the LLM to generate opposite safety instructions.
