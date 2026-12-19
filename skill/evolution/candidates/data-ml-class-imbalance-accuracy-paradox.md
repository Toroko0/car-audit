# Candidate: Accuracy Paradox on Severely Imbalanced Datasets
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Evaluating a binary classifier on a 99-to-1 imbalanced dataset using overall accuracy rewards a degenerate model that always predicts the negative class. Use precision-recall AUC or precision at fixed recall thresholds for imbalanced classification.
Source Context: Fraud detection and anomaly classification
Evidence: A dummy classifier achieves 99 percent accuracy while catching zero positive fraud cases
