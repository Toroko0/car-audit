# Candidate: CUPED Covariate Leakage from Post-Exposure Metrics
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Using metrics recorded after randomization as the CUPED variance-reduction covariate leaks treatment effects into the adjustment term and biases estimated lift. Restrict covariates strictly to pre-experiment observations captured before assignment.
Source Context: online controlled experimentation platform
Evidence: Adjusting an experiment metric with a covariate correlated with treatment exposure systematically attenuates or inflates average treatment effect estimates.
