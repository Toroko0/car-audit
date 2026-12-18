# Candidate: External Contributor CLA Bypass
Target: playbooks/business-and-finance/legal-and-risk/_index.md
Rule: Merging open-source PRs from external developers without a signed Contributor License Agreement (CLA) exposes the company to future copyright and patent infringement claims. Fix: Implement an automated CI/CD check (like CLA Assistant) that blocks PR merges until the author cryptographically signs the CLA.
Source Context: accepting a critical bug fix from a community member in a public GitHub repository.
Evidence: During an acquisition audit, legal identifies undocumented third-party IP in the core product, jeopardizing the deal.
