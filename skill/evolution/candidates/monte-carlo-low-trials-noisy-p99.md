# Candidate: Running Insufficient Monte Carlo Trials Yields Noisy Extreme Percentiles
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Estimating rare 99th-percentile tail losses from only a few hundred simulated draws produces erratic jitter that shifts wildly between identical reruns. Increase trial counts until bootstrapped confidence intervals around the target tail quantile stabilize, or apply variance-reduction techniques.
Source Context: quantitative risk simulation modeling
Evidence: Raising simulation draws from 500 to 50,000 stabilized tail percentile variance across independent seeded runs.
