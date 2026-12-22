# Candidate: Decision Matrix Hidden Weight Sensitivity
Target: playbooks/knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs.md
Rule: Selecting an option solely from a single weighted score ignores how fragile the ranking is to minor weight adjustments; test sensitivity by perturbing top criteria weights by twenty percent and check whether the winner flips.
Source Context: Technical architecture option tradeoff evaluation
Evidence: Rebalancing cost versus latency weights slightly flipped the recommended vendor, exposing an unexamined tie hidden inside the summary score.
