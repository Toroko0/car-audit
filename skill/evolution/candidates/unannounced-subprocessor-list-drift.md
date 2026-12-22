# Candidate: Unannounced Subprocessor List Drift
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Integrating new analytics or hosting vendors in production without updating the public subprocessor registry violates notice clauses in customer DPAs; require legal registry sign-off and advance notice before routing personal data to a new vendor.
Source Context: Privacy compliance change-management gate
Evidence: An engineering rollout added an external error-tracking vendor weeks before updating the published subprocessor list, causing an audit exception.
