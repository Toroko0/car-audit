# Candidate: SOC 2 Controls Disable MFA on Shared Service Accounts Unlogged
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Eliminate interactive password logins on service accounts by using short-lived tokens or scoped machine credentials with immutable audit logs. Exempted shared passwords become invisible blind spots during access audits.
Source Context: Legacy integration account retaining static password auth exempt from MFA policies
Evidence: Pre-audit testing flagged the unmonitored exemption; migrating to scoped API tokens closed the control finding before external fieldwork.
