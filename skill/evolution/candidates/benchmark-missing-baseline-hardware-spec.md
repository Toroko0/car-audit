# Candidate: Benchmark Missing Baseline Hardware Spec
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Publishing throughput numbers without specifying CPU model, memory cap, concurrency level, and software versions prevents readers from judging fairness or reproducing results; attach a complete environment header to every benchmark table.
Source Context: Technical performance evaluation report
Evidence: External readers invalidated a comparison table because one tool ran with multi-threading enabled while the baseline ran single-threaded.
