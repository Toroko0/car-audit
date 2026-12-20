# Candidate: Sample Ratio Mismatch Invalidates A/B Test Lift Metrics
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Reading conversion lift from an experiment whose observed traffic split deviates significantly from the configured allocation hides logging drops, caching bugs, or bot contamination. Run an automated chi-square sample ratio mismatch check daily and halt decision-making whenever mismatch triggers.
Source Context: online experimentation quality monitoring
Evidence: Small unexpected imbalances between control and treatment unit counts frequently reverse apparent positive lift results.
