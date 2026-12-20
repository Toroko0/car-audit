# Candidate: Spreadsheet Circular Reference Calculation
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Prevent unintended circular formula references in financial models, or explicitly configure iterative calculation settings with strict convergence thresholds if recursion is required.
Source Context: Complex multi-tab financial forecasting spreadsheet model
Evidence: A revenue forecasting model returned zero values across all summary sheets because an accidental circular formula dependency disabled automatic calculation in Excel.
