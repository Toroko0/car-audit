# Candidate: Shallow CI Checkout Hides Git Tags and Breaks Semantic Versioning
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Running automated changelog or semantic-release tools inside a shallow git checkout without full tag history hides prior release tags and resets computed version numbers or duplicates notes. Fetch full history and tags explicitly in release jobs before computing the next version.
Source Context: Automated package release pipeline computing next semantic version from git tags
Evidence: A release workflow using default shallow depth computes version 1.0.0 repeatedly because previous release tags are absent from the local clone.
