# Candidate: Hardcoded Key Pair Multi-Tenant Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Hardcoding a single static RSA private key across multiple tenant installations allows any tenant to decrypt traffic from all other tenants. Fix: Generate unique, isolated cryptographic key pairs per tenant during deployment and store them securely in a Key Management Service (KMS).
Source Context: generating JWT signing keys for a multi-tenant enterprise SaaS backend.
Evidence: Tenant A uses their local installation private key to forge valid JWT access tokens for Tenant B's administrative accounts.
