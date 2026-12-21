# Candidate: LLM Eval Datasets Leaking Into Prompt Few-Shot Examples Inflate Scores
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Maintain strict separation between golden evaluation test sets and prompt few-shot demonstration examples, hashing entries to detect overlap in CI. Reusing test queries as examples produces artificial benchmark gains that fail to generalize on unseen traffic.
Source Context: Prompt tuning team pulling high-performing examples directly from the regression test suite
Evidence: Offline accuracy jumped noticeably while live user satisfaction remained flat; isolating evaluation sets and adding overlap hashing exposed the inflated benchmark scores.
