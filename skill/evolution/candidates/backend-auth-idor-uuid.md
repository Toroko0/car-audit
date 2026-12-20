# Candidate: Predictable IDOR Vulnerability
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Use unpredictable UUIDs instead of sequential auto-incrementing integers for public-facing resource identifiers.
Source Context: Document download API
Evidence: A user downloaded sensitive invoices belonging to others by simply incrementing the ID parameter in the URL.
