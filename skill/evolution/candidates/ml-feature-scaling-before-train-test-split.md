# Candidate: Fitting Feature Scalers Before Train-Test Split Leaks Data
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Calling fit_transform on the full dataset prior to splitting leaks test distribution mean and variance into training preprocessing and inflates offline validation scores. Fit scalers and imputers exclusively inside the training fold using a pipeline and apply transform only to validation and test splits.
Source Context: supervised machine learning training pipeline
Evidence: Computing z-score normalization before a holdout split shifts feature bounds in training rows using future test extrema and degrades live generalization accuracy.
