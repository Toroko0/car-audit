# Candidate: Reporting Simulation Means Without Confidence Bands Hides Variance
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Presenting only the single average outcome from a stochastic Monte Carlo run hides bimodal splits and severe downside scenarios that stakeholders must plan around. Always display median, interquartile range, and tail percentiles (p5 and p95) alongside explicit sample convergence counts.
Source Context: stochastic simulation reporting
Evidence: Two scenarios with identical simulated means exhibited vastly different worst-case ruin probabilities once p5 tails were plotted.
