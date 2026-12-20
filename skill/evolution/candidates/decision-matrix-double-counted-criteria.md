# Candidate: Weighted Decision Matrix Double-Counts Correlated Criteria
Target: playbooks/knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs.md
Rule: Including closely overlapping attributes as separate rows in a weighted scoring matrix silently amplifies one factor and distorts objective trade-off comparisons. Group correlated sub-criteria under a single normalized parent weight and run a quick sensitivity check on the top weights.
Source Context: structured architecture tradeoff evaluation
Evidence: Splitting cost into three separate rows inadvertently gives price triple influence over reliability even when both were intended to carry equal weight.
