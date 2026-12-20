# Candidate: URLSearchParams encodes spaces as plus instead of percent-20

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Using `URLSearchParams` to build signed URLs or API query strings encodes spaces as `+` (`application/x-www-form-urlencoded`), which mismatches RFC 3986 `%20` expectations and breaks HMAC signature verification. Use `encodeURIComponent` when `%20` is required.
Source Context: Webhook signature verification or S3 presigned URL query string builder
Evidence: WHATWG URL `URLSearchParams` serializes spaces as `+`, whereas AWS SigV4 and RFC 3986 canonical query strings require `%20`.
