# Candidate: Truncating Critical Refusal Rules Under Maximum Context Load

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Combining oversized system prompts with unbounded retrieved text pushes total tokens past the model context ceiling, silently dropping instructions or conversation history. Set strict token budgets for retrieval chunks and reserve fixed headroom for policy rules.
Source Context: Multi-turn assistant deployment evaluated under peak retrieval payloads
Evidence: When prompt plus context approaches the hard context-window limit, sliding-window truncation strips oldest or lowest-priority blocks without raising an application error.
