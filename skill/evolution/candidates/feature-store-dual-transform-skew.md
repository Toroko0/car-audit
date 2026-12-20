# Candidate: Feature Store Training-Serving Skew From Dual Transform Code
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Computing model features in offline SQL notebooks for training and re-implementing them separately in online application code introduces silent numerical drift in null handling, bucketing, and time zones. Define feature transformations once in a shared pipeline or managed feature store reused by both training and serving.
Source Context: production machine learning feature pipeline
Evidence: Offline validation scores remain strong while live predictions degrade due to subtle rounding and missing-value discrepancies between batch and online code.
