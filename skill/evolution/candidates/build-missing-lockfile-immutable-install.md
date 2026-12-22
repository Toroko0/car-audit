# Candidate: Missing Build Reproducibility Lockfiles Cause Silent Dependency Drift
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Installing floating semver ranges in release builds with npm install instead of strict lockfile enforcement pulls untested transitive patches straight into production bundles. Commit lockfiles and run clean immutable installs such as npm ci inside continuous integration builds.
Source Context: deterministic build and packaging pipelines
Evidence: Unpinned transitive minor bumps broke production builds until strict lockfile-enforced installs became mandatory.
