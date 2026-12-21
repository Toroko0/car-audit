# Candidate: Decision Matrix Missing Sensitivity Check on Weights
Target: playbooks/knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs.md
Rule: Treating razor-thin weighted score differences as decisive winners hides how sensitive the ranking is to subjective weight guesses. Nudge top weights slightly to verify whether the leading choice holds.
Source Context: Architecture vendor tradeoff scoring matrix
Evidence: Small shift in cost weight flips the recommended vendor after teams treated a tie as final.
