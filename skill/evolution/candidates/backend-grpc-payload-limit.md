# Candidate: Default Message Size Exceeded
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Explicitly increase the MaxReceiveMessageSize on gRPC clients and servers if transferring large payloads, or use chunked streaming.
Source Context: File transfer over gRPC
Evidence: The RPC call failed instantly with a ResourceExhausted error because the payload was 5MB, exceeding the 4MB default limit.
