# Candidate: Spreadsheet Formula Hardcoded Magic Constant
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Burying tax rates, discount percentages, or conversion factors directly inside dozens of cell formulas makes updates error-prone and leaves stale numbers unnoticed; isolate all assumptions into one labeled input block referenced by formulas.
Source Context: Financial modeling spreadsheet audit
Evidence: Updating a regional tax rate missed three nested sheet formulas that still contained the hardcoded prior percentage.
