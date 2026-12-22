# Candidate: Floating Major Tags in CI Workflows Introduce Unreviewed Drift
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Referencing third-party automation actions by mutable major tags allows upstream force-pushes to alter privileged build steps without a pull request diff. Pin third-party workflow actions to full commit SHAs and automate updates with reviewed dependency bots.
Source Context: continuous integration pipeline configuration
Evidence: A workflow pointing to a floating major tag silently executed modified runner code after an upstream release tag was moved.
