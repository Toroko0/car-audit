# Candidate: LLM Judge Evals Exhibiting Position Bias in Pairwise Tests
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Asking a model judge to pick the better response between candidate A and candidate B without swapping presentation order systematically favors the first or second slot. Randomize and double-score every pair in both AB and BA orders and count only position-consistent wins.
Source Context: automated llm-as-a-judge evaluation
Evidence: Identical candidate pairs flip winner verdicts purely based on whether an answer appears first or second in the prompt.
