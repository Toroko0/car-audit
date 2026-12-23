# Candidate: SUM Includes Filtered-Out Hidden Rows

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Using a standard summation function on a filtered table silently totals hidden rows, producing overstated subtotals that look accurate. Replace it with a visibility-aware aggregation function whenever users filter or hide rows in reporting tabs.
Source Context: shared operational reporting workbook with active filters
Evidence: Python and web tabular data specifications distinguish raw column aggregation from filtered-view aggregation to avoid silently double-counting hidden records.
