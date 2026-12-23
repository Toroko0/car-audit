# Candidate: Strict Latency Budget Colliding With Multi-Step Reasoning

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Combining a hard low-latency response requirement with mandatory multi-step reasoning prompts in the same specification creates an unsatisfiable target that forces silent truncation or timeout fallbacks. Pair reasoning depth requirements with realistic p95 latency budgets and streaming progress semantics.
Source Context: Product specification defining both real-time response targets and deep multi-step AI generation.
Evidence: Multi-step reasoning outputs frequently exceed 3-second synchronous response timeouts unless latency budgets are relaxed or streamed.
