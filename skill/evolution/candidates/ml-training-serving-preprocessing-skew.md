# Candidate: ML Model Training-Serving Preprocessing Skew
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Writing feature scaling logic twice across Python training scripts and serving APIs introduces subtle rounding and null-handling drift. Share one versioned transform artifact between offline training and online inference.
Source Context: Production machine learning feature pipeline
Evidence: Online predictions degrade steadily after a minor tokenizer change shipped only to serving.
