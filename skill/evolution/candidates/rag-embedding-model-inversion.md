# Candidate: RAG Embedding Model Inversion
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Restrict vector search top-K output sizes and apply differential privacy noise to retrieval scores to mitigate model inversion and text reconstruction attacks against private vector indices.
Source Context: Enterprise knowledge base vector similarity search API
Evidence: Attackers reconstructed proprietary training documents by performing systematic optimization queries against raw vector embedding similarity scores returned by the search API.
