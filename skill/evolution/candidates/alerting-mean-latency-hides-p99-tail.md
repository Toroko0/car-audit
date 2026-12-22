# Candidate: Alerting on Mean Latency Hides Severe User Tail Regressions
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Paging on average request duration lets five percent of requests stall for seconds while the global mean barely moves, blinding on-call teams to real customer pain. Track and alert on high-percentile latency distributions (p95 and p99) segmented by critical endpoint and error class.
Source Context: production service observability alerting
Evidence: A database lock contention regression tripled p99 checkout latency while average response time shifted by only a few milliseconds.
