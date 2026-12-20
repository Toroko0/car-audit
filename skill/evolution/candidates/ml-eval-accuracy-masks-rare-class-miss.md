# Candidate: ML Model Evaluation Uses Accuracy on Severely Imbalanced Labels
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Selecting classifiers based on overall accuracy when positive events represent less than two percent of rows rewards trivial majority-class predictors that miss every real fraud or failure case. Evaluate imbalanced models using precision-recall curves and calibrated recall at fixed false-positive budgets.
Source Context: Imbalanced binary classification model validation pipeline
Evidence: A fraud detector reporting 99 percent accuracy misses nearly all actual chargebacks by predicting legitimate on every transaction.
