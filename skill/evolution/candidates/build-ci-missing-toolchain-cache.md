# Candidate: Build Pipeline Re-Downloading Unchanged Toolchains
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: When CI jobs fetch unchanged packages fresh on every run, builds slow down sharply and break on brief registry timeouts; cache dependencies keyed strictly on lockfile hashes.
Source Context: Continuous integration suite spending most runtime downloading identical package archives
Evidence: Keying the dependency cache on lockfile hashes cut median build duration by more than half.