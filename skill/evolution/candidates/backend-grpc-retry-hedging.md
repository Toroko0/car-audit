# Candidate: Dangerous gRPC Hedging
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Only enable gRPC request hedging (sending duplicate requests to different backends) for strictly idempotent operations to reduce tail latency.
Source Context: gRPC client configuration
Evidence: A non-idempotent payment RPC was hedged due to a slow network, resulting in the user being charged twice simultaneously.
