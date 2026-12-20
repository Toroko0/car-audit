# Candidate: Prompt Injection via Retrieved Untrusted Documents in RAG
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Concatenating untrusted web pages, emails, or uploaded PDFs directly into the system prompt lets hidden adversarial instructions hijack tool calls and leak private session data. Delimit external content strictly inside data tags, keep privileged instructions isolated, and enforce host-side tool authorization gates.
Source Context: retrieval augmented generation security
Evidence: Hidden text embedded inside retrieved documents overrides unguarded assistant instructions when treated as trusted context.
