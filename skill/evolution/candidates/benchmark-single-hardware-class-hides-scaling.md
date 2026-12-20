# Candidate: Benchmark Suite Measures One Hardware Class Hiding Scaling Limits
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Extrapolating throughput rankings measured exclusively on high-core, large-RAM lab servers to constrained edge or single-core containers hides memory-pressure and contention cliffs. Benchmark across representative target deployment tiers spanning low, median, and peak shapes.
Source Context: Comparative database and runtime benchmarking methodology
Evidence: A winning runtime on 64-core nodes crashes with out-of-memory errors when deployed on standard small production containers.
