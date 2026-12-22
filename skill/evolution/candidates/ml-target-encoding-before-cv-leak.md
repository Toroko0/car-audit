# Candidate: Target Encoding Before Cross-Validation Leaks Labels Into Features
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Computing mean target encoding for high-cardinality categorical columns across the entire dataset prior to folding encodes each row's own label into its input feature, producing illusory validation AUC that collapses live. Compute target encoders strictly out-of-fold inside each cross-validation split with smoothing toward the global prior.
Source Context: tabular machine learning feature pipelines
Evidence: Global target encoding yielded inflated offline validation metrics that vanished immediately on held-out production traffic.
