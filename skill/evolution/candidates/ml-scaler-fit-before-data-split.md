# Candidate: Feature Scaler Fit Before Train-Test Split
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When imputers or scalers compute statistics on the entire dataset before splitting train and test sets, subtle leakage inflates validation scores; wrap preprocessing inside a pipeline fit exclusively on training folds.
Source Context: Tabular model losing validation accuracy after moving from notebook code to production pipelines
Evidence: Moving scaling inside the cross-validation pipeline produced honest holdout benchmarks.
