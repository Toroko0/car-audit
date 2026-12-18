# Candidate: X-Forwarded-For Spoofing
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Rely on the remote IP address provided directly by the trusted cloud load balancer, rather than blindly trusting the user-provided X-Forwarded-For header for rate limiting.
Source Context: Express.js proxy configuration
Evidence: An attacker bypassed the IP rate limit entirely by sending a randomized X-Forwarded-For header on every request.
