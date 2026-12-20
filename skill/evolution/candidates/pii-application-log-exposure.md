# Candidate: PII Application Log Exposure
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Logging raw HTTP request payloads or user objects without masking Personally Identifiable Information (PII) exposes unencrypted sensitive data in log aggregators. Fix: Implement custom log masking layout filters that automatically redact fields matching sensitive key names (e.g., ssn, password, credit_card).
Source Context: configuring logback logging filters for a user registration microservice.
Evidence: Customer passwords and credit card security codes appear in plaintext in centralized Elasticsearch log search results.
