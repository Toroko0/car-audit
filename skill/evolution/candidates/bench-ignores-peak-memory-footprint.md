# Candidate: Latency Benchmark Ignoring Memory Footprint
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: When evaluating competing tools strictly on elapsed runtime, heavy in-memory winners crash unexpectedly on larger real-world inputs; record peak RSS memory alongside latency across realistic data scales.
Source Context: Data parser evaluation picking a fast tool that exhausted container memory in production
Evidence: Adding peak-memory tracking disqualified an unsafe option during staging benchmarks.