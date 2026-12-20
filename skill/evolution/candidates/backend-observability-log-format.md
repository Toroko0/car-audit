# Candidate: Unstructured Log Parsing Failures
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Output application logs in structured JSON format to ensure telemetry parsers can reliably extract trace IDs and metadata.
Source Context: Application standard output logs
Evidence: Critical error alerts failed to trigger because a developer added a newline to a log, breaking the regex parser.
