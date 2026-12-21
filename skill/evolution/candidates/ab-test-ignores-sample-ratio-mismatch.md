# Candidate: A-B Tests Ignore Sample Ratio Mismatch Before Reading Lift
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Run a chi-square sample ratio mismatch check comparing expected versus actual variant counts before interpreting any experiment metric. A statistically significant split imbalance signals logging bugs, redirect drops, or bot skew that invalidate conversion results.
Source Context: Fifty-fifty checkout experiment reporting large revenue lift alongside a 52-48 traffic split
Evidence: Sample ratio mismatch check flagged a broken redirect dropping mobile events in the treatment arm; fixing instrumentation removed the illusory lift.
