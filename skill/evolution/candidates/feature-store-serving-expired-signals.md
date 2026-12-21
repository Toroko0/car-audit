# Candidate: Online Feature Store Serving Expired Attributes
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Failing to attach TTL freshness bounds to online feature vectors causes inference services to score silently on stale historical values after pipeline outages. Track feature age metrics and fall back explicitly when expired.
Source Context: Real-time ML feature serving pipeline
Evidence: Fraud risk scores freeze flat after an enrichment consumer lags silently for two days.
