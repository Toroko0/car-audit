# Candidate: LLM Eval Prompt Sharing System Boilerplate Bugs
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running regression evals against bare user prompts instead of the exact assembled production prompt hides wrapper-induced context bloat and tool conflicts. Evaluate the exact rendered payload sent to models.
Source Context: End-to-end LLM evaluation harness
Evidence: Offline eval stays green while live responses break due to conflicting injected formatting rules.
