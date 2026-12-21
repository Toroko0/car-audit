# Candidate: Benchmark Conclusions From a Single Timing Run
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: When reporting latency comparisons from a single run, transient CPU throttling or garbage collection skews winners randomly; execute repeated trials and compare median plus dispersion across runs.
Source Context: Performance spike investigation claiming a regression after one noisy laptop timing test
Evidence: Running 15 repeated trials showed overlapping medians and ruled out a real code regression.