# Candidate: LLM-as-a-Judge Grader Prompt Position Bias
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Evaluating two model outputs in a fixed slot order biases LLM judges toward the first-listed candidate regardless of quality. Swap pair positions across two runs and count only consistent wins.
Source Context: Automated pairwise LLM evaluation suite
Evidence: Candidate A wins significantly more often strictly because it occupied slot one in the prompt.
