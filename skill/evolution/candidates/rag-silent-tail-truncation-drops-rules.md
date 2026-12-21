# Candidate: Context Window Truncation Silently Drops Tail System Instructions
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Measure exact token counts of system prompts, retrieved chunks, and output headroom before dispatching LLM requests, and truncate only lowest-ranked retrieved chunks. Letting provider limits drop trailing messages silently strips safety rules or output formatting instructions.
Source Context: Retrieval-augmented pipeline concatenating long documents ahead of final formatting cues
Evidence: Oversized documents pushed the final JSON schema directive past the context window ceiling, producing malformed prose outputs until budget-aware chunk trimming was enforced before dispatch.
