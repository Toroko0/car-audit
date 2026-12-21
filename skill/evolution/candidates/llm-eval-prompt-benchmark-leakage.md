# Candidate: LLM Eval Prompt Benchmark Leakage
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Adding examples from the held-out eval suite into the system prompt inflates offline scores without generalizing to unseen queries. Split development and held-out evaluation sets strictly.
Source Context: LLM prompt regression evaluation workflow
Evidence: Offline eval hits 98 percent while production task success drops on novel phrasings.
