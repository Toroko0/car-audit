# Candidate: Fitting Feature Scalers Before Splitting Leaks Validation Data
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Always fit normalization, imputation, and encoding transforms strictly on the training partition inside a cross-validation pipeline before transforming validation or test sets. Fitting on the full dataset leaks test distribution statistics and inflates offline evaluation scores.
Source Context: Tabular model training pipeline standardizing numeric features prior to holdout splitting
Evidence: Moving standard scaling inside each fold lowered inflated validation AUC to match production holdout performance, eliminating systematic optimism caused by pre-split global mean and variance leakage.
