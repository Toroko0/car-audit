# Candidate: Scientific Data Pipelines Overwriting Raw Input Snapshots
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Cleaning or filtering raw experimental files in place destroys original observations needed to audit outlier exclusions or re-run updated preprocessing later. Keep raw datasets strictly immutable under versioned checksums and write derived outputs into separate timestamped directories.
Source Context: scientific research data management
Evidence: Reproducing published figures becomes impossible whenever ad-hoc cleaning scripts overwrite original instrument exports.
