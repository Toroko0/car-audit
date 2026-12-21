# Candidate: A/B Test Sample Ratio Mismatch Ignored
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Interpreting p-values before running a chi-square sample ratio mismatch check lets logging drops or redirect bugs masquerade as product lift. Gate every experiment readout on a passing SRM test.
Source Context: Online controlled experiment readout
Evidence: Treatment arm shows higher conversion while missing four percent of assigned sessions.
