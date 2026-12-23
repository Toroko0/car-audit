# Candidate: CSV Decimal Separator Locale Import Shift

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Opening a comma-delimited numeric export created in a period-decimal locale inside a comma-decimal spreadsheet silently parses numbers as text or shifts decimal magnitudes. Explicitly specify UTF-8 encoding, delimiter, and decimal separator during import instead of double-clicking CSV files.
Source Context: Cross-region finance team exchanging exported tabular workbooks between regional desktop environments
Evidence: RFC 4180 defines comma-separated syntax without locale metadata, causing desktop spreadsheet parsers to apply local operating system formatting rules.
