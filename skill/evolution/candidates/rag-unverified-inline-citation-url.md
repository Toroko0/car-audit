# Candidate: Ungrounded Inline Citation Links
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: When RAG generators emit free-form URLs in prose, models occasionally synthesize plausible but broken links; assign short numeric source IDs to retrieved chunks and resolve final URLs deterministically after generation.
Source Context: Research assistant returning clean-looking citation links that resolved to 404 pages
Evidence: Mapping numeric chunk IDs post-generation ensured every displayed citation pointed to a real source.
