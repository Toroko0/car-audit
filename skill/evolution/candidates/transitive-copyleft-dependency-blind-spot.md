# Candidate: Transitive Copyleft Dependency Blind Spot
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Auditing only top-level package licenses misses copyleft obligations introduced by transitive dependencies in lockfiles; run automated SBOM license scanning against the full resolved dependency tree before shipping proprietary artifacts.
Source Context: Software release compliance review process
Evidence: A permissive direct utility package pulled in a transitive GPL-licensed helper, triggering a late release block during customer legal review.
