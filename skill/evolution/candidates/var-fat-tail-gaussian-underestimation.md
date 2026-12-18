# Candidate: VaR Fat Tail Gaussian Underestimation
Target: playbooks/business-and-finance/finance-and-economics/unit-economics-and-saas-metrics.md
Rule: Modeling Value at Risk (VaR) assuming a normal Gaussian distribution underestimates maximum potential losses by ignoring fat-tailed extreme market events. Fix: Use Monte Carlo simulations with Student-t or extreme value distributions (EVT) to calculate VaR under black swan scenarios.
Source Context: modeling risk exposure for an algorithmic trading strategy.
Evidence: The trading desk suffers a 10-sigma loss event in a single afternoon that the Gaussian VaR model predicted would occur once every 10,000 years.
