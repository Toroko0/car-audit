# Candidate: Benchmark Comparing Warm and Cold Runs
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: When comparing two systems without matching cache warm-up states, the warmed run appears artificially faster; separate cold-start and steady-state benchmarks and run identical warm-up passes before timing.
Source Context: Technical evaluation comparing storage engine query latency across candidate tools
Evidence: A reported 5x speedup vanished once both systems executed the same warm-up query set beforehand.