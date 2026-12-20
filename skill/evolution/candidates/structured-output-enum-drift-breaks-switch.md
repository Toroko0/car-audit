# Candidate: Structured Output Enum Drift Breaks Downstream Exhaustive Switches
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Adding a new enum member to an LLM structured output schema without updating downstream switch statements or fallback branches crashes consumers or silently drops new classifications. Keep schema enums versioned alongside consumer exhaustive checks and route unknown values to a monitored fallback.
Source Context: Automated ticket triage pipeline emitting structured JSON categories
Evidence: Introducing a new priority label in the response schema causes legacy queue workers to reject valid model outputs as unrecognized values.
