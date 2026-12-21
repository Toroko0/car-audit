# Candidate: Imbalanced ML Datasets Evaluated Purely on Raw Accuracy Score
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Evaluate rare-event classifiers using precision-recall curves, F1, or cost-weighted confusion matrices rather than raw classification accuracy. A trivial majority-class predictor looks 99 percent accurate while missing every positive anomaly.
Source Context: Fraud-detection classifier reporting 99 percent validation accuracy on a 1-percent positive dataset
Evidence: Reviewing recall revealed the model missed nearly all fraudulent cases; switching selection criteria to precision-recall AUC aligned training with business risk.
