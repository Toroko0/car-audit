# Candidate: gRPC Custom Metadata Header ASCII Lowercase Rule Violation

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Sending HTTP/2 custom gRPC metadata keys containing uppercase letters triggers HTTP/2 protocol stream RST errors because HTTP/2 header keys must be strictly ASCII lowercase. Enforce lowercase key formatting in custom gRPC metadata interceptors.
Source Context: gRPC service metadata interceptor and HTTP2 transport layer
Evidence: Interceptor attaching X-Auth-Token to outgoing gRPC metadata caused HTTP/2 stream reset with PROTOCOL_ERROR.
