# Candidate: Monte Carlo Simulation Missing Convergence Diagnostic Check
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Stopping a Monte Carlo simulation at an arbitrary fixed iteration count without checking standard error convergence leaves tail-percentile risk estimates unstable and noisy across runs. Track running confidence intervals on target quantiles and increase sample size until error bounds meet decision precision.
Source Context: stochastic risk modeling simulation
Evidence: Tail-loss estimates shift noticeably between identical simulation reruns when sample counts are too small to stabilize extreme quantiles.
