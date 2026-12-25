# Candidate: Monte Carlo Importance Weights Underflowing to Zero

Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Multiplying thousands of small transition probabilities in linear space underflows IEEE 754 doubles to exact zero, silently collapsing importance-sampling weights. Accumulate log-likelihoods and apply log-sum-exp normalization before computing expectations.
Source Context: Stochastic reliability simulation pipeline
Evidence: IEEE 754 double precision subnormal numbers underflow to zero below approximately 5e-324 when multiplied directly.
