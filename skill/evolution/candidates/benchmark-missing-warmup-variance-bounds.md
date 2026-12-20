# Candidate: Benchmark Results Reported Without Warmup or Variance Bounds
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Publishing single-run performance benchmarks without discarding cold-start warmup iterations or reporting variance hides noisy outliers and misleads architecture choices. Run multiple steady-state trials, report median and tail percentiles alongside confidence intervals, and document exact hardware and version specs.
Source Context: comparative performance benchmark methodology
Evidence: Single-shot timings fluctuate sharply due to CPU frequency scaling, cache warming, and background noise, reversing apparent winner rankings across reruns.
