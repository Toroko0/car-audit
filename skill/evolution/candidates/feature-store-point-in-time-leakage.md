# Candidate: ML Feature Stores Allowing Future Target Leakage in Time Joins
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Joining historical training labels to feature snapshots using naive equality keys rather than point-in-time as-of joins leaks future updates backward into training rows and produces illusory offline accuracy. Enforce strict event-time point-in-time lookups across all training dataset builders.
Source Context: temporal machine learning feature store
Evidence: Models achieving near-perfect offline AUC collapse in live serving whenever feature rows incorporate post-label updates.
