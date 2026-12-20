# Candidate: Scientific Pipeline Omitting Random Seed and Lockfile Pins
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: When a computational experiment runs without pinning PRNG seeds, package versions, and input dataset checksums, results cannot be reproduced across machines; record exact lockfiles, seeds, and data hashes per run.
Source Context: Computational reproducibility audit
Evidence: Re-running the notebook on an updated environment produced different clustering and p-values.
