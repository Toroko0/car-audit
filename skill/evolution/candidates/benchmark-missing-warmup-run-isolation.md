# Candidate: Benchmark Missing Warmup Run Isolation
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Reporting cold-start first-iteration timings alongside steady-state measurements distorts latency comparisons and exaggerates variance; separate cold-start benchmarks from warmed steady-state runs and record hardware and input parameters explicitly.
Source Context: Comparative system performance benchmark methodology
Evidence: Mixing an initial JIT compilation pass into a five-run average made the newer engine appear slower despite faster steady-state throughput.
