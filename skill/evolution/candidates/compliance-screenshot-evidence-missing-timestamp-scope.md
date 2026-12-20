# Candidate: Audit Screenshot Evidence Missing Timestamp and Filter Scope Rejected
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Collecting operational readiness screenshots cropped without visible system clocks, tenant identifiers, or active query filters causes auditors to reject them as unverifiable. Capture full-window evidence with UTC timestamps and reproducible export queries archived in immutable storage.
Source Context: Internal SOC 2 Type II control evidence collection workflow
Evidence: Auditors request full re-collection of quarterly access review screenshots because cropped images omit both the generation date and the filtered population scope.
