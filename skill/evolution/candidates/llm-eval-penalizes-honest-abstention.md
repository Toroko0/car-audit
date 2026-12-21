# Candidate: LLM Evals Reward Confident Hallucinations Over Calibrated Abstention
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Include unanswerable negative questions inside evaluation suites and reward accurate abstention rather than scoring only answer recall. Recall-only rubrics punish honest uncertainty and encourage models to fabricate plausible guesses.
Source Context: Customer-support QA benchmark containing strictly answerable positive queries
Evidence: Models tuned on positive-only tests invented policy exceptions on unknown topics; adding out-of-scope abstention tests lifted real-world trustworthiness.
