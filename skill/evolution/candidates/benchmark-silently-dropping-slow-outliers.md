# Candidate: Benchmark Report Dropping Slow Outliers Silently
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Trimming slow tail samples as noise without documenting the filter rule conceals garbage-collection pauses and lock contention affecting real users. Always report raw p95 and p99 alongside medians.
Source Context: Performance benchmarking methodology report
Evidence: Benchmark shows smooth sub-20ms averages while live users hit recurring two-second freezes.
