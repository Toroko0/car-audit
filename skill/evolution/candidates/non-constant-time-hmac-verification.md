# Candidate: Non-Constant Time HMAC Verification
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Comparing cryptographic HMAC signatures or API tokens using standard string equality (==) introduces timing side-channel vulnerabilities. Fix: Verify HMAC signatures using constant-time byte comparison functions (crypto.timingSafeEqual or MessageDigest.isEqual).
Source Context: validating incoming webhook signature headers on an API gateway.
Evidence: An attacker executes a timing attack to guess valid webhook signatures byte-by-byte by measuring microsecond response time differences.
