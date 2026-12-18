# Candidate: Symmetric Key Exposure
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Treat webhook symmetric signing secrets with the same severity as database passwords; never commit them or expose them in client-side code.
Source Context: External integration configuration
Evidence: A developer hardcoded the Stripe webhook signing secret into the React frontend, allowing attackers to forge arbitrary payment events.
