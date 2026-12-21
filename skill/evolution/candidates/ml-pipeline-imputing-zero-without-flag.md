# Candidate: ML Feature Pipeline Dropping Missingness Signal
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Replacing missing numeric measurements directly with zero or global means merges genuinely unmeasured records with real low values. Pair imputation with a binary missingness indicator feature where informative.
Source Context: Tabular machine learning feature preprocessing
Evidence: Churn model weakens after missing billing history is conflated with zero-spend accounts.
