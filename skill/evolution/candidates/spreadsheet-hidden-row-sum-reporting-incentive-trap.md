# Candidate: Hiding outlier rows instead of filtering leaves totals silently overstated

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Manually hiding rows to make executive charts look cleaner still includes those values in standard SUM formulas, creating mismatched visuals and overstated totals. Use explicit filtered tables with SUBTOTAL or documented exclusion flags so excluded records stay transparent.
Source Context: Business operations spreadsheet audit reconciling summary totals with visible charts
Evidence: Numerical computing documentation warns that implicit formatting or view changes can silently mask underlying numeric discrepancies.
