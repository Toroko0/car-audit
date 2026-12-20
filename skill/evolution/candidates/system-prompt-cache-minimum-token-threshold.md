# Candidate: Prompt Caching Minimum Token Threshold Silently Misses
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Sending a static system prompt shorter than the provider minimum cacheable token threshold silently disables prefix caching and bills full input rates. Verify static prefix length meets the threshold and alert on sustained zero cache-read token metrics.
Source Context: Production LLM chat service using prefix-based prompt caching for shared instructions
Evidence: Requests with a 600-token system prompt return zero cached read tokens against a 1024-token minimum cacheable prefix requirement.
