# Candidate: CI checkout without submodules leaves empty submodule directory

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Cloning a repository with Git submodules without `--recurse-submodules` or `submodules: recursive` checks out only the gitlink SHA as an empty directory, causing builds to fail with missing files. Enable `submodules: recursive` in CI checkout.
Source Context: Continuous integration build for a repository referencing shared Git submodules
Evidence: Default `git clone` and `actions/checkout` leave submodule directories empty unless `git submodule update --init --recursive` is run.
