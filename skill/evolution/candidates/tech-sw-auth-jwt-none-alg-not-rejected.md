# Candidate: JWT Verifier Accepting Unpinned Algorithm Header
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: When a token verifier trusts the alg header inside an untrusted JWT instead of enforcing an explicit server-side allowlist, attackers can forge none-algorithm or HMAC-confused tokens; pin expected algorithms in verifier options.
Source Context: Authentication security review
Evidence: Unpinned JWT verification accepted forged tokens when algorithm confusion was tested.
