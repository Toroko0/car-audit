# Candidate: Feature Pipelines Compute Rolling Averages Using Future Row Leakage
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Enforce strict backward-looking time windows anchored strictly before the prediction timestamp on every time-series aggregation feature. Centered or unshifted rolling windows leak future outcomes directly into offline training.
Source Context: Demand-forecasting pipeline computing centered seven-day averages across historical tables
Evidence: Unrealistic offline scores collapsed immediately in live serving; shifting windows strictly backward aligned offline and production accuracy.
