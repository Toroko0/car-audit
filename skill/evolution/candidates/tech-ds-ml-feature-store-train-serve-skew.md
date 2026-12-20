# Candidate: ML Pipeline Computing Features Differently in Training and Serving
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When offline training uses batch SQL aggregations while online inference computes features in application code, subtle null-handling or windowing drift degrades accuracy; share one feature definition or log point-in-time snapshots.
Source Context: ML productionization review
Evidence: Model AUC dropped sharply in production due to timezone and null-imputation differences between SQL and Python.
