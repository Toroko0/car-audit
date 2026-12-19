# Candidate: Uncorrected Multiple-Metric Testing in Experiments
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Evaluating twenty secondary metrics in an A/B test at p < 0.05 without multiple-comparison correction guarantees spurious false-positive winners. Pre-register one primary decision metric and apply Benjamini-Hochberg FDR correction to secondary metrics.
Source Context: Product experimentation and analytics
Evidence: Approximately one in twenty null metrics appears statistically significant by pure chance when uncorrected
