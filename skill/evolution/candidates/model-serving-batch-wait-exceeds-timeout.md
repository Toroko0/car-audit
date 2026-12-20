# Candidate: Model Serving Batch Timeout Exceeds Client HTTP Deadline
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Configuring dynamic inference batching wait windows longer than upstream gateway request timeouts wastes GPU compute generating predictions for clients that already disconnected and retried. Align maximum batch queue delay strictly below caller timeout budgets.
Source Context: Dynamic batching GPU inference server configuration review
Evidence: Retry storms amplify queue saturation whenever client connections cancel mid-batch while the server finishes computing discarded outputs.
