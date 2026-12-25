# Candidate: Release Archive Embedding Local Host User Ownership

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: When packaging scripts archive build outputs using default host metadata, local user IDs and timestamps leak into release bundles and break reproducible checksum comparisons. Normalize archive ownership, file permissions, and modification timestamps during packaging so identical sources yield identical artifacts.
Source Context: reproducible software release packaging pipeline
Evidence: Build-reproducibility guidance requires stripping non-deterministic host metadata such as numeric UID, GID, and local wall-clock timestamps from packaged tarballs.
