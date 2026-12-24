# Candidate: Subtracting nearly identical large floating-point numbers loses significant digits

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Computing differences or variance directly from large uncentered floating-point values cancels leading significant bits and amplifies rounding noise into wrong scientific outputs. Shift data by a baseline mean or use numerically stable single-pass algorithms.
Source Context: Numerical simulation pipeline computing summary variance metrics
Evidence: Standard floating-point documentation demonstrates how finite binary precision limits accuracy during subtraction.
