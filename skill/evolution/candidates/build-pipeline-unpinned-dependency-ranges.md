# Candidate: Build Pipeline Installing Unpinned Ranges
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Running package installs without enforcing frozen lockfiles lets upstream patch releases alter builds silently between identical commits. Use deterministic lockfile-strict install commands inside CI builds.
Source Context: Reproducible CI build system configuration
Evidence: Unchanged release branch fails compilation overnight after a transitive patch bump.
