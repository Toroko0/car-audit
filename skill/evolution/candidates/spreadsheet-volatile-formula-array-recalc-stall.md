# Candidate: Volatile Functions Combined With Dynamic Array Spill

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Combining volatile functions such as NOW or OFFSET inside large dynamic array formulas forces full-workbook recalculation on every single cell edit and stalls collaborative sheets. Replace volatile range offsets with structured INDEX references and isolate timestamps in a single static input cell.
Source Context: Multi-tab financial model combining dynamic arrays with volatile references
Evidence: Standard modeling and reliability guidance warns that volatile dependencies invalidate cached calculations and trigger cascading recalculations.
