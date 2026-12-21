# Candidate: Benchmarks Run on Throttled Shared Hardware
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: When running comparative benchmarks on laptops or noisy shared hosts, thermal throttling and neighbor workloads skew results unpredictably; execute comparisons on pinned dedicated hardware under consistent power modes.
Source Context: Database evaluation showing wild speed swings between morning and afternoon runs on the same laptop
Evidence: Repeating the suite on an isolated fixed-clock machine yielded reproducible single-digit variance.