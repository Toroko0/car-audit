# Candidate: Fitting Preprocessing Scalers Before Train-Test Split
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Fitting normalization scalers or missing-value imputers on the full dataset before splitting leaks test distribution statistics into training and inflates validation scores. Fit all preprocessing transformers strictly on the training fold and transform held-out splits.
Source Context: Tabular machine learning training pipelines
Evidence: Offline cross-validation metrics drop in production when test-set mean and variance were included during scaler fitting
