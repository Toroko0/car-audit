# Candidate: No Label-Distribution Monitor After Deployment
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: When deployed models monitor only HTTP errors and latency, upstream data shifts silently degrade prediction quality without triggering alerts; track input feature distributions and output score quantiles weekly against training baselines.
Source Context: Classification service returning healthy status codes while precision slipped steadily over two quarters
Evidence: Alerting on input null-rate spikes caught an upstream formatting change within hours instead of months.
