# Candidate: LLM Structured Output Schema Bypass
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Always validate model-generated structured JSON outputs against strict backend JSON schema parsers before downstream execution to prevent malformed payload injections.
Source Context: Backend microservice parsing LLM-generated JSON tool arguments
Evidence: The backend executed unvalidated JSON structures returned by the language model, leading to unexpected field type casting errors and command execution failures.
