# Candidate: Cold-Cache First-Run Measurements Corrupt Benchmark Comparisons
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Recording benchmark timings from the very first un-warmed run without separating startup and steady-state phases conflates OS page-cache fills and JIT compilation with runtime performance. Execute explicit warmup iterations and report cold-start and steady-state percentiles separately.
Source Context: Performance benchmarking harness comparing competing system builds
Evidence: The first candidate executed always tests slower solely because it pays cold disk-cache loading while subsequent contenders run warm from RAM.
