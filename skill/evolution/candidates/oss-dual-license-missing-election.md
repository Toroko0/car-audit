# Candidate: Open Source Governance Omitting Dual-License Dependency Flags
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Allowing automated license scanners to reject or accept dual-licensed packages blindly misses election requirements between commercial and copyleft options. Record the chosen license explicitly inside dependency metadata and escalate ambiguous dual-license expressions to legal review.
Source Context: software supply chain license review
Evidence: Automated CI checks misclassify OR-expression dual licenses when no explicit election policy is documented.
