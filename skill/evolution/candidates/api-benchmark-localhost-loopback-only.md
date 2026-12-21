# Candidate: API Benchmark Testing Loopback Only
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Measuring endpoint speeds strictly over localhost loopback ignores TLS setup, cross-region routing, and real client RTT overhead. Include realistic wide-area network latency in user-facing performance tests.
Source Context: Web API latency benchmarking methodology
Evidence: Checkout feels sluggish abroad despite sub-10ms internal server benchmark scores.
