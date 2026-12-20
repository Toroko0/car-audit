# Candidate: Split Multiline Stack Traces
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Configure log forwarders (like Fluentd/Promtail) to detect and group multiline Java/Python stack traces into a single log entry.
Source Context: Log shipping configuration
Evidence: A Java NullPointerException generated 50 separate log lines in Kibana, making it impossible to search or trace the actual error.
