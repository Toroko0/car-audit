# Candidate: Shallow Dependency Scanners Miss Deeply Nested License Conflicts

Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Configuring automated bill-of-materials scans with a shallow traversal depth cap ignores copyleft licenses hidden inside fifth- or sixth-level transitive packages until enterprise due diligence flags them. Run full-depth lockfile resolution including optional runtime dependencies before every major release.
Source Context: Commercial software release compliance and third-party dependency auditing
Evidence: Modern package ecosystems frequently pull in hundreds of transitive libraries nested many levels beyond direct manifest declarations.
