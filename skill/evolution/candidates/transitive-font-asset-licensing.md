# Candidate: Transitive Font Assets Bypassing Audits

Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Standard dependency scanners focus on source libraries and silently ignore bundled font and icon assets. Add static media and font directories to the automated license allowlist before shipping releases.
Source Context: Software composition review of web and desktop release bundles containing third-party media.
Evidence: Bundled display fonts with restricted commercial clauses passed code-only license checks undetected.
