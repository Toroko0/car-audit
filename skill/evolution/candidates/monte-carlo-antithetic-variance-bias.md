# Candidate: Monte Carlo Correlated Worker Seeds
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Initializing parallel Monte Carlo workers with identical or sequential integer seeds produces correlated random streams that understate tail-risk variance; use independent counter-based PRNG streams keyed by worker ID and replication index.
Source Context: Distributed stochastic risk simulation cluster
Evidence: Launching eight workers seeded by Unix second timestamp duplicated entire sample paths and shrank estimated 99th-percentile error bounds by more than half.
