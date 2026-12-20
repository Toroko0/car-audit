# Candidate: Interceptor Auth Bypass
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ensure authentication interceptors apply to all gRPC methods globally, or strictly maintain a whitelist of public endpoints to prevent silent bypasses.
Source Context: gRPC server middleware
Evidence: A newly added administrative RPC was accessible to the public because the developer forgot to add it to the authentication interceptor's required list.
