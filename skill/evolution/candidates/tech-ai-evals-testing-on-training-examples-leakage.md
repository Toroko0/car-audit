# Candidate: LLM Eval Suite Measuring Performance on Prompt Examples
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: When an evaluation dataset overlaps with few-shot examples embedded in the system prompt, benchmark scores reflect memorization rather than generalization; enforce strict hash-based deduplication between few-shot exemplars and eval splits.
Source Context: LLM evaluation pipeline audit
Evidence: Offline accuracy dropped 18 points once few-shot prompt examples were removed from the test set.
