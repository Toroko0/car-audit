# Candidate: Time Wait Socket Exhaustion
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Opening and rapidly tearing down short-lived TCP socket connections without HTTP connection pooling exhausts all available ephemeral ports in TIME_WAIT state. Fix: Enable HTTP persistent connections (keep-alive) and reuse pooled HTTP clients across API requests.
Source Context: executing high-throughput outbound HTTP requests to microservice APIs.
Evidence: High-concurrency backend services crash with java.net.BindException: Address already in use as 60,000 sockets linger in TIME_WAIT.
