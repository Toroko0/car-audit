# Candidate: Open Source Notice Files Omitted From Redistributed Docker Images
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Generating attribution NOTICE files only for application source code while overlooking base OS packages inside redistributed container images violates permissive license redistribution obligations. Produce a complete SBOM covering every container layer and bundle consolidated attribution notices inside release artifacts.
Source Context: container image open-source compliance
Evidence: Automated SBOM audits flag missing copyright notices from base image packages omitted by language-only license checkers.
