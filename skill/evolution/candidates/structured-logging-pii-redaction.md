# Candidate: Structured Logging PII Redaction
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Implement automated middleware log masking to sanitize sensitive personal data, authorization tokens, and credentials from structured log payloads before emission.
Source Context: Application logging middleware and log drain formatter
Evidence: An API error handler logged the complete HTTP authorization header containing bearer tokens, exposing production API credentials in central log aggregation systems.
