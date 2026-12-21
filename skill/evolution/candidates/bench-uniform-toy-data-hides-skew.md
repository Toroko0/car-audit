# Candidate: Synthetic Benchmark Using Uniform Tiny Data
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: When benchmarking queries exclusively on small uniform synthetic tables, real-world skew and hot-key contention stay hidden; mirror production cardinality distributions and tail key frequencies during evaluation.
Source Context: Engine migration showing unexpected tail latency on skewed multi-tenant customer IDs
Evidence: Re-running tests with skewed distributions surfaced a hot-partition bottleneck before launch.