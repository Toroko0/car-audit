# Candidate: Correlated Parallel Monte Carlo Streams From Shared Seeds
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Reusing identical PRNG seeds or sharing a non-isolated generator across parallel Monte Carlo workers produces correlated sample paths that underestimate variance. Spawn independent substreams per worker using SeedSequence or counter-based RNGs.
Source Context: Parallelized stochastic simulation workloads
Evidence: Parallel worker outputs exhibit duplicate or correlated trajectories when initialized without independent seed spawning
