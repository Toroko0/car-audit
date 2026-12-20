# Candidate: P-Hacking Metric Peeking
Target: playbooks/knowledge-and-communication/research-and-analysis/_index.md
Rule: Continuously checking A/B test results and stopping the experiment the moment a statistically significant p-value is reached guarantees false positives due to p-hacking. Fix: Pre-register the required sample size based on a power analysis and strictly lock the dashboard until the statistical power threshold is met.
Source Context: running a conversion rate optimization test on a checkout page.
Evidence: The experiment is called early as a 'winner' after 2 days, but the winning variant underperforms the control when fully deployed to production.
