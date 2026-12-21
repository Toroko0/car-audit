# Candidate: Reproducible Research Scripts Overwrite Raw Input Datasets in Place
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Mount raw source datasets read-only and write every cleaned intermediate or derived output into separate versioned directories. Modifying raw files in place destroys audit provenance and prevents safe re-runs after bug fixes.
Source Context: Analysis script cleaning outlier rows and saving back onto the original downloaded CSV
Evidence: A unit-conversion bug required re-downloading raw archives to recover original values; separating immutable raw and derived folders protected provenance cleanly.
