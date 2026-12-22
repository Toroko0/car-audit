# Candidate: Independent Sampling of Correlated Monte Carlo Inputs Understates Tail Risk
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Drawing correlated variables from independent marginals cancels joint downside moves and severely underestimates extreme tail percentiles. Model dependence with a covariance matrix, Cholesky decomposition, or copula calibrated to historical joint behavior.
Source Context: quantitative risk simulation modeling
Evidence: Simulating two positively correlated loss factors independently produced a 99th-percentile loss estimate far below the correlated joint draw baseline.
