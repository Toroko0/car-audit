# Candidate: Legacy Export Formats Silently Truncate Rows Past Format Ceiling

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Exporting large analytical tables into legacy workbook formats or past the million-row worksheet ceiling silently drops trailing transactions without raising visible summary errors. Validate exact exported row counts against source query totals before presenting downstream totals.
Source Context: Automated financial reporting export and multi-tab spreadsheet reconciliation
Evidence: Older spreadsheet binaries cap worksheets at sixty-five thousand five hundred thirty-six rows and modern grids cap just over one million rows.
