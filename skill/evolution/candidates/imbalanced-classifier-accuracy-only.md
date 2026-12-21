# Candidate: Imbalanced Classifier Reported With Accuracy Only
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Evaluating rare-event classifiers strictly by headline accuracy rewards trivial majority-class predictions with zero real utility. Report precision-recall AUC, recall at fixed false-positive budget, and confusion matrices.
Source Context: Imbalanced binary classification model review
Evidence: Deployed anomaly model hits 99.5 percent accuracy while missing nearly every real incident.
