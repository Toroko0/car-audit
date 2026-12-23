# Candidate: Workbook Manual Recalc Stale Export

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: When a heavy model is left in manual calculation mode and exported to CSV or PDF after updating inputs, downstream tabs write stale cached values with zero warning. Force a full workbook recalculation and stamp a calculated-at timestamp cell checked before every export.
Source Context: Multi-tab quarterly forecast model exported for executive review
Evidence: Data integrity frameworks treat unrefreshed cached formula outputs as silent state-synchronization failures during reporting.
