# Candidate: Peeking and Stopping Experiment Early on First Green
Target: playbooks/technology/data-and-science/statistical-analysis-and-experiments.md
Rule: When checking split-test significance daily and stopping immediately upon crossing a threshold, random noise causes elevated false wins; commit to a fixed sample size upfront or use sequential testing bounds.
Source Context: Growth team shipping a variant on day three that turned flat over the following month
Evidence: Enforcing pre-registered sample durations eliminated premature false-positive rollouts.
