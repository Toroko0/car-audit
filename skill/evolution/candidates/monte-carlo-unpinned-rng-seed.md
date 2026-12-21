# Candidate: Monte Carlo Unpinned RNG Seed
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Executing stochastic simulations without recording the RNG seed and generator version makes extreme tail runs impossible to reproduce. Persist seed, sample count, and library version with every output report.
Source Context: Risk analysis Monte Carlo simulation run
Evidence: Re-running the same notebook produces different p99 loss estimates and fails audit.
