# Candidate: CSV Export Formula Injection
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Sanitize CSV export cell values starting with formula trigger characters (`=`, `+`, `-`, `@`) to prevent spreadsheet applications from executing arbitrary injected formulas upon opening.
Source Context: Web application CSV data export report generator
Evidence: An attacker registered an account username starting with `=cmd|'/c calc'!A0` which exported to CSV and executed arbitrary shell commands when opened in Microsoft Excel.
