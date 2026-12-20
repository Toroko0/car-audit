# Candidate: Monte Carlo Convergence Check Stops Before Tail Quantile Stabilizes
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Halting Monte Carlo runs once the sample mean stabilizes leaves extreme tail percentiles (such as p99 loss estimates) noisy and severely understated under heavy-tailed inputs. Monitor standard error directly on the target tail quantile rather than the mean before stopping.
Source Context: Financial risk Monte Carlo simulation convergence harness
Evidence: Repeating the same simulation batch produces wildly swinging p99 tail estimates despite nearly identical sample means.
