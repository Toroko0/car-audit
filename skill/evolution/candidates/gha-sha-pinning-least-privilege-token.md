# Candidate: Pin Third-Party Actions to Full Commit SHAs with Minimal Token Permissions
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Reference third-party workflow actions by immutable 40-character commit SHA (with the human tag in a comment) and set default `permissions: { contents: read }`, elevating write scopes only on jobs that require them.
Source Context: Automated continuous integration workflow consuming third-party actions
Evidence: Mutable version tags such as `@v4` can be repointed silently after upstream compromise, and overly broad workflow tokens expand the blast radius.
