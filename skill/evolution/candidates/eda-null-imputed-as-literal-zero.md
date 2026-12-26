# Candidate: Zero-Imputed Missing Sensor Readings
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When replacing missing observations with literal zero, dashboards cannot distinguish failed probes from true zero readings; preserve null explicitly or add a companion missing-indicator flag before aggregation.
Source Context: Telemetry reporting pipeline showing artificial dips during brief collector outages
Evidence: Switching missing values back to null removed phantom zero drops from weekly trend charts.
