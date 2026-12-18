# Candidate: Accidental Public Cache
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Explicitly set `Cache-Control: private` on endpoints returning user-specific data to prevent shared intermediate proxies from caching the response.
Source Context: User account settings API
Evidence: A corporate proxy cached the CEO's profile settings and served them to all other employees on the same corporate network.
