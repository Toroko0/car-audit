# Candidate: NPM Lockfile Omission Supply Chain
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Always commit and enforce package lockfiles in version control and run automated dependency auditing tools to prevent silent malicious dependency substitution attacks.
Source Context: Node.js project repository missing lockfile tracking
Evidence: A contributor's build pulled a malicious typosquatted package version because the repository omitted `package-lock.json`, allowing semver ranges to resolve compromised packages.
