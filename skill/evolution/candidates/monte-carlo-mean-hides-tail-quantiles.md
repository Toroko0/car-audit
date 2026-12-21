# Candidate: Monte Carlo Runs Report Mean Only and Hide Tail Risk Quantiles
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Always report percentile tails (such as p5, p50, p95, and p99) alongside probability of exceeding critical thresholds in simulation outputs. Presenting averages alone conceals catastrophic downside scenarios in skewed distributions.
Source Context: Capacity planning simulation summarizing server saturation purely by average queue delay
Evidence: Mean latency looked acceptable even though p99 tail events breached SLA timeouts regularly; exposing full quantile bands guided appropriate headroom sizing.
