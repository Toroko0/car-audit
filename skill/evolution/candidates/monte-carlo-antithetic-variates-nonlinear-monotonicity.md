# Candidate: Antithetic Variates on Non-Monotonic Outputs Increase Variance
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Applying antithetic variates to a simulation whose output is non-monotonic in the input uniforms can introduce positive correlation and raise estimator variance. Verify negative pair correlation empirically before retaining antithetic pairing in production runs.
Source Context: Quantitative risk simulation using variance reduction techniques
Evidence: A symmetric barrier payoff modeled with paired antithetic draws exhibits higher standard error than plain independent Monte Carlo sampling.
