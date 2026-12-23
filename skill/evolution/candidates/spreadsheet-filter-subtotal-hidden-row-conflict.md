# Candidate: Spreadsheet AutoFilter Combined With Static SUM Double-Counting Filtered Totals

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Pairing interactive table filters with plain SUM formulas displays misleading grand totals that still include hidden rows while analysts read the view as a filtered subset. Use SUBTOTAL or AGGREGATE functions for filtered summary blocks and label total rows clearly.
Source Context: operational reporting spreadsheets and collaborative financial analysis workbooks
Evidence: Consistent with documented spreadsheet calculation behavior when combining row visibility filters with static aggregation ranges
