# Candidate: Benchmark Methodology Testing Only Cold-Cache First Reads
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Measuring database or web performance solely on flushed empty caches ignores realistic steady-state hit ratios and exaggerates worst-case disk latency. Report both cold-cache and warm-cache distributions separately alongside realistic working-set sizes.
Source Context: system performance benchmark design
Evidence: Cold-only benchmarks skew architectural choices toward over-provisioned storage tiers irrelevant to steady-state hot traffic.
