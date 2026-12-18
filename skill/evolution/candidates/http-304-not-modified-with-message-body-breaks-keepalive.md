# Candidate: HTTP 204 or 304 response with body breaks keep-alive framing

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Sending a message body or `Transfer-Encoding: chunked` on an HTTP `204 No Content` or `304 Not Modified` response violates RFC 9110 and desynchronizes HTTP/1.1 keep-alive socket framing. Strip the body and payload headers whenever emitting `204` or `304`.
Source Context: Custom HTTP middleware or reverse proxy handling conditional or empty responses
Evidence: RFC 9110 states `204` and `304` responses cannot contain a message body; clients and proxies treat any trailing bytes as the start of the next response.
