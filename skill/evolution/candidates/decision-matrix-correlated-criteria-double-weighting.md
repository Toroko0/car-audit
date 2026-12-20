# Candidate: Correlated Decision Matrix Criteria Silently Double-Weight One Factor
Target: playbooks/knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs.md
Rule: Listing multiple overlapping criteria such as license fee, infrastructure cost, and support cost as separate top-level rows unintentionally multiplies the effective weight of price over reliability or security. Group related sub-metrics under a single parent weight before normalizing scores.
Source Context: Vendor selection and architecture trade-off weighted decision matrix
Evidence: Three cost-adjacent rows sum to over half the total score despite an intended 25 percent budget priority, steering selection toward the cheapest fragile option.
