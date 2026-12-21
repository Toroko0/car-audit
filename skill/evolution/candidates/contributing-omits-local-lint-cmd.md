# Candidate: Contributor Guidelines Omit First-PR Verification Command
Target: playbooks/operations-and-logistics/community-and-moderation/contributor-and-maintainer-ops.md
Rule: Include the exact local test and lint command inside CONTRIBUTING.md so external contributors catch formatting failures before opening pull requests. Missing local check docs inflate avoidable CI churn.
Source Context: Open-source repository failing newcomer PRs on undocumented style checks
Evidence: Adding a copy-pasteable verification block cut first-PR lint failures dramatically.
