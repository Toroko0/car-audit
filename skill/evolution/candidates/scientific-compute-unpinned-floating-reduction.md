# Candidate: Scientific Compute Unpinned Floating Reduction
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Parallel floating-point reductions sum elements in nondeterministic thread order, causing small rounding differences that break bit-exact regression checks across runs; use compensated summation or deterministic reduction trees with tolerance-based assertions.
Source Context: Reproducible numerical simulation test suite
Evidence: Identical simulation inputs produced slightly diverging trailing digits across repeated runs on different thread counts.
