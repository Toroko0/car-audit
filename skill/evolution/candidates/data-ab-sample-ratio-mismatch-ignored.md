# Candidate: Ignoring Sample Ratio Mismatch in A/B Tests
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Interpreting A/B test lift when observed variant traffic splits diverge significantly from the configured allocation indicates broken randomization, redirect loss, or bot skew. Run a chi-square Sample Ratio Mismatch check before trusting any experiment metric.
Source Context: Online controlled experiment validation
Evidence: Chi-square p-values below 0.001 on traffic split counts reveal telemetry loss or client-side crash bias
