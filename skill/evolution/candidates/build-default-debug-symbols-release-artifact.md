# Candidate: Release Builds Shipping Default Unstripped Debug Symbols

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Packaging compiled binaries with default unstripped debug symbols inflates artifact size and exposes internal source paths and function names to downstream users. Strip public release binaries while archiving matching symbol maps separately in a private crash-analysis store.
Source Context: Continuous delivery release packaging and binary hygiene audit
Evidence: Security and software supply-chain guidance recommends minimizing unnecessary metadata and debug internals inside distributed artifacts.
