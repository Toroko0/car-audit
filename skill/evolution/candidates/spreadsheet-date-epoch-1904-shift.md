# Candidate: Spreadsheet Date Epoch Four-Year Shift

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Copying raw date serials between workbooks using the 1904 date epoch and templates using the 1900 epoch silently shifts dates by four years and one day. Standardize all shared templates on one epoch and exchange cross-workbook dates as ISO-8601 strings.
Source Context: cross-platform spreadsheet template exchange and date copy
Evidence: Standardized date formatting specifications prevent ambiguous calendar serialization across heterogeneous software environments.
