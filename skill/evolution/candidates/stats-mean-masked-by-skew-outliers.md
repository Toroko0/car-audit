# Candidate: Mean Summary Masked by Extreme Outliers
Target: playbooks/technology/data-and-science/statistical-analysis-and-experiments.md
Rule: When summarizing heavily skewed metrics with only the arithmetic mean, a handful of extreme values distort conclusions; always report median and upper percentiles alongside the mean.
Source Context: Experiment readout claiming broad speedup based on average response time across heterogeneous traffic
Evidence: Median latency was unchanged while two timeout outliers drove the entire reported average shift.
