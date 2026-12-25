# Candidate: Publishing Performance Benchmarks Without Cold-Start Separation

Target: playbooks/creative-and-media/publishing/technical-blogs-and-devrel.md
Rule: Averaging a handful of raw requests without separating cold-start warmup from steady-state load distorts published latency charts by orders of magnitude. Run explicit warmup iterations, report sample size, and show p50 and p95 percentiles.
Source Context: Engineering benchmark article audit prior to public launch announcement
Evidence: Small un-warmed runs mix JIT compilation and connection-pool setup into steady-state timings, producing misleading speed claims that fail external reproduction.
