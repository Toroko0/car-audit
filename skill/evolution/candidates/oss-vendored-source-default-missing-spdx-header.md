# Candidate: Vendored Source Files Committed Without Explicit License Header Retention

Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Copying small utility modules into a repository without preserving original license headers lets automated scanners treat them as proprietary defaults and omit them from outbound notices. Retain original SPDX identifiers in every vendored file and track provenance in a central manifest.
Source Context: software supply chain audits and internal repository dependency vendoring workflows
Evidence: Aligned with software integrity and provenance governance guidance for third-party component tracking
