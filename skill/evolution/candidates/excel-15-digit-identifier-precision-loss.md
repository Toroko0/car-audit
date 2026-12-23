# Candidate: Spreadsheet 15-Digit Identifier Precision Loss

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: When importing numeric IDs or account numbers longer than 15 digits as numbers, floating-point precision truncates trailing digits to zeros and merges distinct rows. Force text column formatting during import and quote identifier fields before opening CSV exports.
Source Context: Financial operations reconciliation workbook importing transaction logs
Evidence: IEEE 754 binary64 floating point provides 53 bits of significand precision, roughly 15 to 17 significant decimal digits.
