# Candidate: Benchmark Suites Omit Warm-Up Discard Cycles Before Timing Loops
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Discard initial JIT compilation, connection-pool setup, and cold cache iterations before recording steady-state benchmark latencies. Including one-time startup overhead inside tight loop averages distorts micro-benchmark conclusions.
Source Context: Performance test averaging first-run timing directly beside steady-state iterations
Evidence: First-iteration outliers tripled reported mean latency; adding explicit warm-up runs yielded stable, repeatable measurements.
