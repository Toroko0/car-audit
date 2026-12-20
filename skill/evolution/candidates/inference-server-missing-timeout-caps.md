# Candidate: Model Serving Endpoints Missing Request Timeout Caps
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Allowing runaway generation prompts or stalled decode loops to run without strict server-side timeouts saturates GPU worker slots and starves healthy traffic during peak demand. Enforce explicit max-token limits and request deadline cancellation across every inference gateway.
Source Context: production llm inference cluster
Evidence: A handful of stuck long-context requests exhaust batch slots and elevate queue latency for unrelated callers.
