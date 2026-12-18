# Candidate: Metadata Spoofing
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Strip sensitive internal headers (like `x-internal-user-id`) from external incoming gRPC metadata before forwarding requests to backend services.
Source Context: gRPC API Gateway
Evidence: An external attacker gained admin privileges by passing `x-internal-user-id: 1` directly in the gRPC metadata payload.
