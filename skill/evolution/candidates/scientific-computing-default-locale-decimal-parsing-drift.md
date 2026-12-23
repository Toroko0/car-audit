# Candidate: Default OS Locale Alters Delimited Numeric Data Parsing

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Running data-ingestion scripts without pinning an explicit numeric locale causes decimal points and thousands separators to parse differently across regional operating systems, silently corrupting floating-point columns or raising type errors. Explicitly set POSIX locale formatting and explicit delimiter options in every file reader call.
Source Context: Cross-region scientific analysis script ingesting plain-text delimited numeric datasets.
Evidence: Regional system defaults switching comma and period decimal separators silently mis-scale or drop floating-point values.
