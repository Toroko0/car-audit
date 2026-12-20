# Candidate: Dockerfile Timestamp Cache Busting
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Avoid inserting volatile timestamps or dynamic build dates into intermediate Dockerfile layers, as non-deterministic instructions invalidate layer caching and slow down CI builds.
Source Context: Container build definition Dockerfile script
Evidence: CI build times spiked from 2 minutes to 20 minutes because a `RUN date` instruction invalidated all subsequent Docker cache layers on every single commit.
