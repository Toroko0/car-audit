# Candidate: Opaque gRPC Error Masking
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Map internal domain exceptions to standard gRPC status codes (e.g., NOT_FOUND, ALREADY_EXISTS) rather than throwing generic UNKNOWN errors.
Source Context: gRPC service error handler
Evidence: Upstream services could not implement fallback logic because every downstream failure simply returned an UNKNOWN status.
