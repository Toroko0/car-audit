# Candidate: RAG Document Chunk Metadata Poisoning
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Cryptographically sign or isolate chunk source metadata during RAG vector indexing pipelines to prevent uploaded files from injecting forged authorization headers or prompt instructions into search results.
Source Context: Enterprise knowledge base RAG retrieval pipeline
Evidence: Malicious PDF uploads injected forged metadata claiming official administrative source status, tricking the retriever into promoting unvetted answers in agent outputs.