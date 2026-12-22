# Candidate: Monte Carlo Warmup Burn-In Discarded Zero
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Computing summary statistics immediately from initial transient MCMC or queue simulation states biases averages toward artificial startup defaults; discard an explicit burn-in window and verify stationarity before aggregating quantiles.
Source Context: Stochastic simulation steady-state estimation
Evidence: Initial empty-queue latency draws dragged simulated average wait times artificially low until warm-up burn-in was excluded.
