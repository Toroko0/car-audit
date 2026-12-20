# Candidate: AI PRD Omits Fallback UX for High-Latency or Refused Responses
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Writing AI feature specifications that define only successful model outputs leaves engineers with no product contract for safety refusals, rate limits, or timeout fallbacks. Specify degraded UI states, retry budgets, and non-AI fallback paths for every model-backed interaction.
Source Context: Product requirements document for an LLM-assisted drafting workflow
Evidence: Production safety refusals render blank spinner cards indefinitely because error and refusal copy was omitted from the spec.
