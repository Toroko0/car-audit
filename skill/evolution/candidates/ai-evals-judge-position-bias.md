# Candidate: Pairwise LLM Judge Position Bias
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Evaluating two model outputs in a single fixed A-B order with an LLM judge introduces position bias that skews win rates toward the first or second slot. Run each pair in both orders and count only position-consistent wins, treating flipped outcomes as ties.
Source Context: Automated pairwise model evaluation harnesses
Evidence: Swapping candidate order in pairwise LLM judge prompts measurably changes win-rate outcomes
