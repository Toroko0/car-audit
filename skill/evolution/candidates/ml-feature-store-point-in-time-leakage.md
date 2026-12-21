# Candidate: ML Feature Store Point-in-Time Leakage
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Joining historical training events against current mutable aggregates injects post-event values into model features. Use strict as-of point-in-time joins bounded by each label timestamp.
Source Context: Offline supervised model training pipeline
Evidence: Validation AUC collapses immediately when the model serves live production features.
