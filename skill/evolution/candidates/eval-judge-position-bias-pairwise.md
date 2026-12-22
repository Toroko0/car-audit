# Candidate: Eval Judge Position Bias Pairwise
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running pairwise LLM-as-a-judge comparisons in a single fixed A-B ordering allows model preference for the first or second slot to skew win rates; evaluate every pair in both A-B and B-A orders and count disagreements as ties.
Source Context: Automated model evaluation benchmark harness
Evidence: Swapping candidate order flipped over fifteen percent of borderline judge verdicts before position-swapped averaging was added.
