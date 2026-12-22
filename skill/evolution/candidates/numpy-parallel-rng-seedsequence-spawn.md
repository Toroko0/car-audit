# Candidate: Parallel Monte Carlo Streams Must Use SeedSequence Spawn
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Derive independent worker RNG streams via `SeedSequence(root).spawn(n)` or `rng.spawn(n)` passed to `default_rng` instead of ad-hoc offsets like `root + worker_id`; hash-based spawning prevents correlated or overlapping parallel streams while keeping runs reproducible.
Source Context: Multi-process stochastic simulation across parallel workers
Evidence: Naive integer seed offsets can produce correlated sequences across workers, whereas `SeedSequence.spawn()` produces statistically independent deterministic child streams.
