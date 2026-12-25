# Candidate: Implicit locale decimal comma in CSV ingest

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Parsing numerical CSV exports under the host operating system default locale silently swaps commas and periods or fails on non-US datasets. Always pass an explicit decimal separator, encoding, and schema assertion to every data loader.
Source Context: Cross-regional scientific dataset ingestion and statistical notebooks
Evidence: Numerical computing documentation notes that floating-point parsing depends on exact string formatting conventions and explicit locale control.
