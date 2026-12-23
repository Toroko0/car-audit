# Candidate: Monorepo SBOM Node Limit Silent Truncation

Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: When automated SBOM generators hit default maximum depth or node-count caps on large dependency trees, deep transitive packages are silently omitted from license audits. Set explicit failure gates on truncation warnings and generate per-service bills of materials.
Source Context: Generic enterprise software release pipeline auditing open source dependency graphs
Evidence: Observed in build pipeline audits where capped graph traversal exited cleanly while dropping nested transitive license records.
