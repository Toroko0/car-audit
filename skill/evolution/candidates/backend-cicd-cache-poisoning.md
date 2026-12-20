# Candidate: CI Cache Poisoning
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Include the hash of dependency lockfiles (e.g., package-lock.json) in the CI cache key to prevent restoring incompatible packages across branches.
Source Context: Node.js build pipeline
Evidence: A PR introduced a breaking dependency update, but the build passed because it incorrectly restored the cache from the main branch.
