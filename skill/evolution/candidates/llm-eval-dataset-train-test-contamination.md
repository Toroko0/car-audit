# Candidate: LLM Eval Dataset Train-Test Contamination
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Benchmarking prompt revisions against the same few example cases already pasted into few-shot prompt instructions inflates reported accuracy and hides generalization failures; hold out a separate unseen evaluation split frozen before prompt tuning.
Source Context: Prompt optimization regression evaluation suite
Evidence: A tuned prompt achieved near-perfect accuracy on development examples yet regressed noticeably on fresh user tickets.
