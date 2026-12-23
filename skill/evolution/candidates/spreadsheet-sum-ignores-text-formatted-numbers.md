# Candidate: Spreadsheet Sum Ignores Text Numbers

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: When imported numeric columns default to text strings, aggregate functions like SUM silently skip those cells without raising an error and understate totals. Run an ISNUMBER validation check column and coerce imported fields explicitly before summarizing.
Source Context: Monthly expense consolidation workbook importing bank CSV feeds
Evidence: RFC 4180 defines CSV fields as untyped text strings, leaving numeric type inference entirely to spreadsheet applications.
