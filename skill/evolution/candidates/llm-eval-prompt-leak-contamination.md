# Candidate: LLM Eval Datasets Contaminated by Production Prompt Leaks
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Evaluating fine-tuned or prompted models on held-out examples that inadvertently overlap with system prompts, few-shot demonstrations, or training corpora inflates benchmark accuracy and hides real generalization gaps. Deduplicate eval suites against prompt templates and training hashes before interpreting score gains.
Source Context: automated llm evaluation suite hygiene
Evidence: Model pass rates drop noticeably on fresh production queries when memorized few-shot templates overlap with benchmark test cases.
