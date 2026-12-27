# Candidate: Accuracy Metric Used on Imbalanced Classes
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When positive events make up less than two percent of rows, overall accuracy hides total failure on minority detections; report precision, recall, and precision-recall AUC alongside confusion matrices.
Source Context: Fraud classification prototype advertising 99 percent accuracy during initial review
Evidence: Inspecting the confusion matrix revealed the baseline missed nearly all rare fraudulent events.
