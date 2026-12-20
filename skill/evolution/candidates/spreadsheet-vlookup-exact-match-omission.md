# Candidate: Spreadsheet VLOOKUP Exact Match Omission
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Always set the fourth argument of `VLOOKUP` to `FALSE` or `0` for exact matching, because omitting it defaults to approximate matching on unsorted tables and returns erroneous lookup rows.
Source Context: Financial spreadsheet model lookup formula
Evidence: A financial report displayed incorrect employee salary matching because a `VLOOKUP` formula omitted the exact-match parameter, returning adjacent table rows on unsorted data.
