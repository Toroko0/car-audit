# Candidate: Benchmark Run Skipping Cache Warmup Iterations
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Averaging initial cold-start iterations with steady-state measurements distorts performance comparisons and hides real regressions behind warmup noise. Discard explicit warmup runs and report median plus p95 separately.
Source Context: Technical systems benchmark methodology
Evidence: New release looks slower solely because one cold JIT run skewed a five-sample average.
