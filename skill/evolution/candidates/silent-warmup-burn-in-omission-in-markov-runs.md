# Candidate: Silent warmup burn-in omission in Markov runs

Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Recording summary statistics from tick zero of a steady-state simulation silently biases averages toward the arbitrary initial condition. Discard an explicit warm-up burn-in window and verify stationarity before accumulating output samples.
Source Context: Queueing, inventory, and stochastic process simulation models
Evidence: Numerical simulation guidelines warn that uncalibrated floating-point accumulation and transient startup states distort long-run estimates.
