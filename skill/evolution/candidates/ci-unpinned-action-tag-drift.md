# Candidate: Unpinned CI Action Tags Allow Upstream Supply-Chain Drift
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Pin third-party CI workflow actions and build plugins to immutable full commit SHAs rather than mutable major-version tags like v3. Mutable tags can be force-pushed upstream, introducing unreviewed code directly into deployment pipelines with repository secrets.
Source Context: Continuous integration workflow referencing external release actions by floating major tags
Evidence: An upstream tag retarget changed build behavior across multiple repositories unexpectedly; pinning actions to verified commit SHAs with automated update PRs stabilized pipeline integrity.
