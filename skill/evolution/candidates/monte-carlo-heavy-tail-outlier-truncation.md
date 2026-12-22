# Candidate: Monte Carlo Heavy-Tail Outlier Truncation
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Sampling stochastic delays exclusively from thin-tailed Gaussian distributions underestimates rare cascading failures in real queues; fit heavy-tailed distributions or run stress-test quantiles alongside baseline draws.
Source Context: Capacity and latency risk simulation model
Evidence: Observed tail outage durations exceeded the simulated 99.9th percentile repeatedly because log-normal burstiness was not modeled.
