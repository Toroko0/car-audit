# Candidate: Copyleft Dependency Bundled in Proprietary Binary
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: When automated dependency upgrades pull in a relicensed transitive package, proprietary artifacts can inadvertently inherit copyleft obligations; run SPDX license checks in CI on every lockfile change.
Source Context: Commercial desktop software release pipeline scanning third-party packages prior to external distribution
Evidence: A minor version bump introduced a dual-licensed copyleft component that CI flagged before the release tag was cut.