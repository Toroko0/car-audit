# Candidate: AB Test Sample Ratio Mismatch
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Evaluating treatment lift without first checking expected versus observed variant traffic counts lets broken bucketing or asymmetric logging bias conclusions; gate every experiment readout on a sample ratio mismatch chi-square test before trusting p-values.
Source Context: Online controlled experimentation analysis pipeline
Evidence: A client redirect experiment assigned a nominal 50-50 split but logged 47 percent treatment traffic due to slower page exit, creating false positive conversion lift.
