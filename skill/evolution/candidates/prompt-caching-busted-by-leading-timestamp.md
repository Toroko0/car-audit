# Candidate: Prompt Caching Invalidated by Leading Dynamic Timestamp
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Injecting per-request timestamps or session IDs at the start of system prompts defeats prefix prompt caching and multiplies input token costs. Keep static instructions first and append dynamic context at the end.
Source Context: LLM inference prompt caching optimization
Evidence: Cache hit rate drops to zero after adding a live minute-level clock string to line one.
