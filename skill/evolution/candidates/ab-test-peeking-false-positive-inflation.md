# Candidate: A/B Experiment Peeking Without Sequential Correction
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Stopping an online experiment early the first day a fixed-horizon p-value dips below five percent inflates false-positive rates well above the nominal alpha target. Pre-commit sample sizes and minimum run durations or switch to always-valid sequential testing methods with explicit stopping rules.
Source Context: online controlled experimentation platform
Evidence: Repeated daily significance checks on underpowered A/A tests yield spurious early winners that reverse before full cycle completion.
