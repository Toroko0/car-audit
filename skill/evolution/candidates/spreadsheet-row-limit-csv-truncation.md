# Candidate: CSV Import Silently Truncating Past Spreadsheet Row Limit

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Opening large delimited exports directly inside desktop spreadsheet software silently drops rows past the grid ceiling, skewing totals without breaking formulas. Check raw line counts prior to import and process files above row limits in a database or streaming script.
Source Context: Data analyst importing multi-year transaction logs into a workbook for quarterly reconciliation.
Evidence: Standard CSV format specifications define unbounded record streams with no built-in sheet row limit enforcement.
