# Candidate: Benchmarks Run With Warmed Caches Misrepresent Cold-Start Latency
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Measuring latency strictly after repeated warmup loops reports best-case resident-memory speeds while ignoring first-request TLS handshakes, disk reads, and JIT compilation spikes seen in production. Report cold-start and steady-state warm distributions separately with exact warmup counts disclosed.
Source Context: system performance benchmarking
Evidence: Warm-only microbenchmarks masked multi-second first-invocation stalls experienced by serverless and cold-restarted workers.
