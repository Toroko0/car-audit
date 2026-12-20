# Candidate: AI Feature PRDs Omitting Latency and Token Budgets
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Approving AI feature specs without explicit p95 latency targets and per-request token cost ceilings leads to unshippable multi-step agent chains. Specify hard p95 latency and unit-cost budgets alongside accuracy metrics in every AI PRD.
Source Context: AI product technical specifications
Evidence: Prototypes chaining five sequential LLM calls fail production launch reviews due to 15-second latency and negative margins
