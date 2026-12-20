# Candidate: SOC2 Unauthorized Prod Access
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Allowing developers persistent, non-expiring SSH or direct database access to production environments violates SOC 2 Type II segregation of duties. Fix: Implement temporary, just-in-time (JIT) access grants with strict audit logging and mandatory peer approval for production access.
Source Context: reviewing IAM roles during an annual security compliance audit.
Evidence: The auditor flags that 15 engineers have standing dmin access to the production AWS account without a time-bound ticketing system.
