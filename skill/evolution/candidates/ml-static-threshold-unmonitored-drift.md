# Candidate: Hardcoding Stale Model Thresholds Without Drift Alerts Degrades Precision
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Deploying a binary classifier with a static probability cutoff assumes class prevalence and score calibration remain frozen forever, silently increasing false positives during seasonal shifts. Monitor live prediction score distributions and input feature drift against training baselines with automated alert thresholds.
Source Context: production ML model monitoring
Evidence: Seasonal traffic mix changes shifted unmonitored classifier precision sharply without throwing a single HTTP error.
