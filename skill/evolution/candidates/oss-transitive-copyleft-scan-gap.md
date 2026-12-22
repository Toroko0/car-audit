# Candidate: Unreviewed Transitive Copyleft Dependency Contaminates Proprietary Builds
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Auditing licenses only on direct top-level packages misses transitive sub-dependencies licensed under strong copyleft terms that impose source-disclosure obligations. Run automated SBOM and full-tree license scanning in continuous integration and block disallowed licenses prior to release.
Source Context: commercial software release governance
Evidence: A direct permissive dependency pulled in a nested copyleft library that escaped manual README review and required remediation before shipment.
