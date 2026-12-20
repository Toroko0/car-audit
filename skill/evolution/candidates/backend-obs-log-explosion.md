# Candidate: Unbounded Log Volume
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Implement dynamic log level controls (e.g., via feature flags) to allow downgrading verbose DEBUG logs to WARN globally without requiring a deployment.
Source Context: Microservice logging configuration
Evidence: A rogue loop started logging 50,000 DEBUG messages per second, generating a $20,000 Datadog bill in 4 hours.
