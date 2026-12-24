# Candidate: Multiply Raw Importance Weights Across Many Simulation Dimensions

Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: When multiplying hundreds of raw likelihood ratios in floating point, product weights underflow to zero and silently collapse effective sample size to a single draw; accumulate log weights and apply a log-sum-exp shift before normalizing probabilities.
Source Context: High-dimensional importance-sampling run in numerical simulation code
Evidence: Language floating-point documentation demonstrates finite binary precision limits where repeated multiplication of small fractions flushes to zero.
