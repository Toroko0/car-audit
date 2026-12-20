# Candidate: Columnar SELECT * Anti-Pattern
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Strictly explicitly select only the required columns when querying columnar databases to minimize disk I/O and memory decompression costs.
Source Context: Analytical reporting dashboard
Evidence: A dashboard query using `SELECT *` scanned 5TB of data and cost $25, when selecting the 3 necessary columns would have scanned 50GB.
