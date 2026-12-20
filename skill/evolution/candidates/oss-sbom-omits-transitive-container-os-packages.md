# Candidate: Language-Only SBOM Omits Transitive Container Base OS Packages
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Generating software bills of materials solely from application lockfiles misses OS-level libraries and system binaries baked into container base images. Scan final built container images alongside source lockfiles to capture complete transitive licensing and notice obligations.
Source Context: Containerized service release pipeline generating compliance SBOM artifacts
Evidence: An SPDX document built only from application manifests fails to list GPL-licensed system utilities bundled in the runtime base layer.
