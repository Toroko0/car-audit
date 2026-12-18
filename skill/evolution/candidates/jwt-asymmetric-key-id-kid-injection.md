# Candidate: JWT Key ID Injection Allows Blind Database Query or Path Traversal

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Passing untrusted `kid` header values directly into database queries or file system lookup functions during JWT public key resolution enables SQL injection or arbitrary file read attacks; sanitize `kid` input or restrict lookup to a strict in-memory key map.
Source Context: API gateway JWT signature verification and public key discovery middleware
Evidence: JWT parser executed unsanitized file read using header `kid` parameter causing directory traversal and key spoofing.
