# Candidate: Weak ETag breaks HTTP Range and If-Match requests

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Returning a weak `ETag` (`W/"..."`) for endpoints supporting `Range` (`If-Range`) or optimistic concurrency (`If-Match`) causes strong comparison to fail, falling back to full `200 OK` downloads or `412 Precondition Failed`. Emit strong ETags for byte-exact resources.
Source Context: File download or REST resource endpoint supporting partial content or conditional updates
Evidence: RFC 9110 requires strong comparison for `If-Match` and `If-Range`, which always evaluates weak ETags as non-matching.
