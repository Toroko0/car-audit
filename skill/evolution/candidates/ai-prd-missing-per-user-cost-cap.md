# Candidate: AI PRD Omitting Cost-Per-Request Alert Cap
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Shipping open-ended agentic endpoints without per-session token ceilings exposes unit margins to automated abuse or runaway retry loops. Define hard token budgets and rate-limit fallbacks in the PRD.
Source Context: Generative AI feature cost governance
Evidence: Single power-user loop burns an entire monthly API allocation over one weekend.
