# Candidate: JWT Token Verification Accepting None Algorithm
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Decoding JWTs without pinning an explicit allowlist of expected signing algorithms lets attackers tamper with the header alg field and forge unsigned tokens or confuse asymmetric keys with symmetric secrets. Enforce a single expected algorithm server-side during every token verification call.
Source Context: stateless api token authentication
Evidence: Forged bearer tokens pass signature validation whenever verification libraries accept algorithm hints directly from untrusted headers.
