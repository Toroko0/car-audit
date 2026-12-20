# Candidate: JWT Validation Bypass
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Ensure custom serverless authorizers explicitly validate the JWT signature and expiration, not just decode the payload.
Source Context: Serverless JWT verification
Evidence: An attacker gained admin access by modifying the JWT payload because the authorizer only used base64 decode without verification.
