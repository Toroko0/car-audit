# Candidate: System Prompt Omits Explicit Abstention Rule on Missing Context
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Instructing an assistant to always answer helpfully without granting explicit permission to say when evidence is insufficient encourages confident fabrication on unanswerable queries. Include a clear abstention directive telling the model to state gaps directly when retrieved context lacks support.
Source Context: Retrieval-grounded customer support assistant system prompt
Evidence: Without an explicit abstention instruction, the model invents unsupported refund policies whenever knowledge-base lookups return empty hits.
