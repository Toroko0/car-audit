# Candidate: Simulation Sweep Running Too Few Tail Replications
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Reading p99 tail bounds from small iteration counts creates unstable estimates driven by one lucky or unlucky draw. Size replication counts using bootstrap confidence intervals on the target percentile.
Source Context: Monte Carlo tail risk estimation
Evidence: Repeated simulation batches report sharply differing worst-case capacity targets.
