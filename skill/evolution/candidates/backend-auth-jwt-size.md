# Candidate: Massive JWT Payloads
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Keep JWT payloads minimal (e.g., User ID, Roles). Do not store massive profile objects in the token, as it bloats every HTTP request header.
Source Context: Authentication token generation
Evidence: API requests failed with 431 Request Header Fields Too Large because the JWT contained the user's entire purchase history.
