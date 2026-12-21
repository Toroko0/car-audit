# Candidate: Transitive Copyleft Dependencies Leak Into Proprietary Builds
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Run automated license scanning across the full resolved transitive dependency tree rather than inspecting only direct package manifests. Indirect sub-dependencies with strong copyleft terms can trigger unwanted source-disclosure obligations in distributed commercial binaries.
Source Context: Commercial desktop software build auditing only top-level manifest declarations before release
Evidence: A post-release SBOM audit discovered a GPL-licensed transitive helper pulled in by a utility library; enabling automated full-tree license checks in continuous integration caught incompatible licenses before packaging.
