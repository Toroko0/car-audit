# Candidate: Model Serving Endpoints Return Raw Stack Traces on Malformed Input
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Validate tensor shapes, data types, and value ranges at the serving gateway and return sanitized 4xx error codes with request IDs rather than raw framework tracebacks. Unbounded inputs crash GPU workers and leak internal path details.
Source Context: Public inference API passing unvalidated array sizes directly into model preprocessing
Evidence: Oversized input payloads triggered worker out-of-memory restarts; adding schema-level input bounds and sanitized error responses kept serving replicas stable.
