# Candidate: Benchmarking Reports Omit Variance and Run Count Across Trials
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Run performance benchmarks multiple repeated trials and report median plus interquartile spread or standard deviation alongside sample count. Single-run timings amplify noisy background CPU jitter into false regressions.
Source Context: Engineering PR reporting one-shot timing comparisons from a shared runner
Evidence: Repeating five timed runs separated real algorithmic gains from runner noise consistently.
