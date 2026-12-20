# Candidate: Sample Ratio Mismatch Ignored Invalidates Experiment Lift
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Reading conversion lift from an experiment whose observed traffic split deviates materially from the configured allocation ratio masks broken bucketing or asymmetric bot filtering. Run a chi-square sample ratio mismatch check automatically and block lift reporting when triggered.
Source Context: Product experimentation automated readout dashboard
Evidence: A rollout configured for an even split reports strong positive lift while harboring a persistent 54-to-46 variant traffic imbalance.
