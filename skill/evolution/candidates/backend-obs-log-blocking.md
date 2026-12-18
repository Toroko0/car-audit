# Candidate: Synchronous I/O Logging
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Use asynchronous logging appenders that write to a memory buffer before flushing to disk or network, preventing disk I/O from blocking the main application thread.
Source Context: Application logging setup
Evidence: During a traffic spike, the application froze completely because threads were waiting on synchronous locks to write logs to a slow EBS volume.
