# Candidate: Training-Serving Feature Skew Silently Degrades Live ML Predictions
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Computing batch training features in SQL while re-implementing online features in streaming application code causes subtle null-handling or timezone drift that ruins live model accuracy. Share a single declarative feature definition or materialize both paths from one unified feature store.
Source Context: production machine learning feature engineering
Evidence: Divergent rounding and window boundaries between offline notebooks and online services caused silent prediction drift after deployment.
