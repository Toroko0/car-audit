# Candidate: Vector Database Tenant Isolation Bypass
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Always include explicit multi-tenant organization ID metadata filters in vector similarity search queries to prevent cross-tenant data leakage in shared RAG indices.
Source Context: Multi-tenant SaaS application retrieval-augmented generation engine
Evidence: A vulnerability in the RAG retrieval layer allowed a user in Tenant A to query and retrieve proprietary document chunks belonging to Tenant B due to missing namespace filters.
