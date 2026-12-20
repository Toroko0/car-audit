# Candidate: Missing gRPC Deadlines
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Always propagate context deadlines across gRPC boundaries to prevent hanging routines when downstream services stall.
Source Context: Internal gRPC service communication
Evidence: A misconfigured backend service hung indefinitely, causing all upstream caller threads to block and exhaust memory.
