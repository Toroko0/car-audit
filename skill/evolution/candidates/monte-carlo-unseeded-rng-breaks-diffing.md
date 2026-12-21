# Candidate: Unseeded Monte Carlo Simulators Break Regression Diffing
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Pin explicit pseudorandom generator seeds and record the generator algorithm version in every simulation run manifest. Unseeded runs prevent distinguishing genuine model regressions from sampling noise during automated comparison checks.
Source Context: Quantitative risk simulation suite comparing baseline and updated parameter sets across runs
Evidence: Two runs of identical input parameters produced differing tail quantiles under ambient seeding; storing an explicit fixed seed and generator version made baseline regression checks deterministic and reproducible.
