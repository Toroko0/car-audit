# Candidate: Uncorrected Multiple Metric Testing Inflates False Positives
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Evaluating dozens of secondary experiment metrics at alpha 0.05 without multiple-comparison correction guarantees spurious statistically significant wins. Designate one primary decision metric or apply family-wise error or false-discovery-rate correction such as Benjamini-Hochberg.
Source Context: product experimentation analytics platform
Evidence: Testing 20 independent null metrics at alpha 0.05 yields a 64 percent probability of at least one false positive result.
