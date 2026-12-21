# Candidate: Structured Output Auto-Repair Looping Infinitely
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Re-sending malformed JSON outputs back to the model in unbounded self-repair loops burns API budget whenever schemas are underspecified. Cap repair attempts at two retries before returning explicit errors.
Source Context: Automated LLM JSON validation wrapper
Evidence: Single ambiguous enum triggers twelve retry calls during a brief production burst.
