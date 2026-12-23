# Candidate: Catastrophic Cancellation at Floating-Point Precision Cliff

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Subtracting nearly equal IEEE 754 binary64 values destroys leading significant bits and produces silent numerical garbage past 15 decimal digits; reformulate difference expressions algebraically or switch to arbitrary-precision decimals when relative error thresholds are crossed.
Source Context: Numerical physics and statistical variance pipelines processing large-offset measurements
Evidence: IEEE 754 binary64 floating-point arithmetic holds 53 bits of significand precision, roughly 15 to 17 significant decimal digits.
