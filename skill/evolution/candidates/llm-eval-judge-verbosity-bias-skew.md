# Candidate: LLM-as-a-Judge Verbosity Bias Skews Pairwise Scores
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Pairwise LLM evaluators systematically favor longer, more verbose completions over concise accurate ones when rubrics omit length controls. Add explicit conciseness criteria, penalize filler, and monitor score correlation with response token length.
Source Context: Automated regression evaluation harness comparing candidate prompt variants
Evidence: Pairwise judge selects bloated restatements over exact short answers until rubric criteria explicitly score brevity and factual density.
