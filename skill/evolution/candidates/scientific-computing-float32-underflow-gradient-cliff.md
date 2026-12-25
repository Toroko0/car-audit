# Candidate: Underflowing Small Probabilities in Unlogged Float32 Loops

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Multiplying thousands of small probabilities in 32-bit floating point silently underflows the product to exact zero, breaking likelihood comparisons. Accumulate sums in log space or promote critical reductions to 64-bit precision with finiteness checks.
Source Context: Numerical modeling pipeline audit reviewing silent zero-probability outputs
Evidence: IEEE 754 float32 drops below normal precision near 1e-38 and flushes to zero, causing downstream divisions or log calls to collapse without convergence warnings.
