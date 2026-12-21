# Candidate: AI Feature PRD Missing Fallback Latency Budget
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Shipping generative features without an explicit p95 timeout and deterministic fallback leaves core workflows blocked during provider latency spikes. Specify streaming, retry caps, and graceful degraded UI states in the PRD.
Source Context: Generative AI feature technical specification
Evidence: Draft summary endpoint stalls checkout review screens for thirty seconds during peak load.
