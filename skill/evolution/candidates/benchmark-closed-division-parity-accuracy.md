# Candidate: Lock Model, Dataset, and Quality Thresholds for Apples-to-Apples Benchmarks
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Hold model architecture, dataset, preprocessing, and minimum accuracy targets constant against a documented reference baseline when comparing throughput or latency; optimizing speed below target quality invalidates benchmark parity.
Source Context: Competitive performance benchmark methodology and reproducibility review
Evidence: Comparing aggressive quantization against an unquantized baseline without enforcing an accuracy floor exaggerates speedup while hiding quality regression.
