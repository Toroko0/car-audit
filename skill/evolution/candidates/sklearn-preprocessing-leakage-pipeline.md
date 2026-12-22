# Candidate: Fit Preprocessing Transformers Only Inside Cross-Validation Splits
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Split train and test data before fitting scalers, imputers, or feature selectors, and wrap them with the estimator inside a `Pipeline`; fitting preprocessing on the full dataset leaks test distribution statistics and inflates evaluation metrics.
Source Context: Tabular ML training and cross-validation workflow
Evidence: Applying `StandardScaler.fit_transform(X)` before `train_test_split` exposes test mean and variance to training folds, causing optimistic offline scores that degrade on unseen data.
