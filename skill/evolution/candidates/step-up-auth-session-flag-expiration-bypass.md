# Candidate: Step-Up Authentication Flags Persist Beyond Action Scope

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Storing step-up authentication state on long-lived session tokens without enforcing short action-scoped TTLs allows stale step-up flags to authorize privileged operations indefinitely; bind step-up verification to explicit operation tokens with a maximum 5-minute lifespan.
Source Context: High-security financial transaction and account settings API
Evidence: User completed MFA for password update, and session retained step-up authorization flag for external payout modification hours later.
