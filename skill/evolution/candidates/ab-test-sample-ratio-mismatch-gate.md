# Candidate: Sample Ratio Mismatch Invalidates A/B Test Readouts
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Ignoring a statistically significant gap between expected 50-50 traffic splits and observed enrolled counts conceals broken randomization, bot skew, or client-crash dropouts that bias conversion winners. Run an automated chi-square sample-ratio-mismatch check before reading any treatment metric.
Source Context: online experimentation quality checks
Evidence: Even a one-percent traffic imbalance between variants reliably signals logging bugs or differential failure rates.
