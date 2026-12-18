# Candidate: REST Content-Type Charset Header Parameter Deserialization Bypass

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Strict string matching on Content-Type header values drops requests or bypasses validation when clients append parameters like charset=utf-8. Parse Content-Type headers using media type utilities rather than exact string equality.
Source Context: REST API content negotiation and body parser middleware
Evidence: Header Content-Type application/json; charset=utf-8 failed exact match check and returned HTTP 415 Unsupported Media Type.
