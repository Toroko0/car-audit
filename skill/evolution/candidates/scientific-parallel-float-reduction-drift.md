# Candidate: Scientific Script Relying on Implicit Thread Ordering
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Running parallel floating-point sums across varying thread counts introduces tiny non-associative rounding shifts that fail strict equality checks. Document thread settings and use tolerance-based assertions.
Source Context: Reproducible numerical scientific computing
Evidence: Identical code passes on a four-core laptop yet mismatches final digits on a cluster node.
