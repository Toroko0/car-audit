# Candidate: Early Peeking at Running A/B Tests Inflates False Winners
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Checking p-values daily and stopping an experiment the moment significance crosses 0.05 dramatically inflates false-positive ship decisions because random walks cross thresholds repeatedly. Pre-commit to a fixed sample size horizon before launch or apply sequential alpha-spending testing methods.
Source Context: online product experimentation
Evidence: Repeated daily peeking at an A/A null test falsely triggered significance far above the nominal five-percent error rate.
