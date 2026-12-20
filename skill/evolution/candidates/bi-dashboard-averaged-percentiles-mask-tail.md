# Candidate: Dashboard Percentiles Averaged Across Regions Skew Tail Latency
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Computing an overall p95 or p99 metric by averaging pre-aggregated regional percentile columns produces mathematically invalid summaries that mask high-latency outlier regions. Always compute global percentiles from raw histograms or mergeable sketch structures.
Source Context: Executive BI dashboard aggregating regional service latency metrics
Evidence: Averaging four regional p95 numbers understates true global p95 latency whenever one high-volume region experiences severe tail spikes.
