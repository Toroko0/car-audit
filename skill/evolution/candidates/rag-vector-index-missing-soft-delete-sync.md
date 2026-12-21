# Candidate: RAG Vector Index Missing Soft-Delete Sync
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Removing documents from the primary store without deleting or tombstone-filtering matching vector chunks allows assistants to retrieve stale or revoked facts. Propagate deletions and permission updates to the index atomically.
Source Context: Retrieval-augmented generation knowledge index
Evidence: Assistant quotes an outdated refund policy weeks after the wiki page was archived.
