# Candidate: Scientific Script Overwrites Raw Input Dataset In Place
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Cleaning or normalizing measurements directly back into the original raw data file destroys provenance and prevents re-running updated preprocessing pipelines without re-acquiring source data. Keep raw inputs read-only and emit transformed outputs into separate versioned directories.
Source Context: Reproducible scientific data-analysis script repository
Evidence: Discovering an earlier unit-conversion bug becomes unrecoverable because the cleaning script replaced raw CSV columns in place.
