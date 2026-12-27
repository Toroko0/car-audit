# Candidate: Random Train-Test Split on Time-Series Data
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When forecasting time-ordered metrics with a random train-test split, future points inform past predictions and exaggerate offline accuracy; enforce chronological splits or expanding-window cross-validation.
Source Context: Demand forecasting model passing offline evaluation yet underperforming immediately after deployment
Evidence: Switching from random shuffle to chronological holdout revealed a sharp drop in realistic forecast precision.
