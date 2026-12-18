# Candidate: Survivorship Bias Feature Selection
Target: playbooks/knowledge-and-communication/research-and-analysis/_index.md
Rule: Training a predictive churn model exclusively on data from active, successful users ignores the traits of churned users, causing severe survivorship bias. Fix: Always sample the training dataset from the entire historical population, explicitly including failures and churned cohorts, to identify causal differences.
Source Context: analyzing customer behavior to predict subscription renewals.
Evidence: The model predicts a 99% renewal rate across the board because the training data only contained users who had already renewed at least once.
