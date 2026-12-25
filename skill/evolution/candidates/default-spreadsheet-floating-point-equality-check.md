# Candidate: Spreadsheet Reconciliations Failing on Floating-Point Dust

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: When financial tabs compare summed decimal values using raw equality checks, binary floating-point rounding dust causes exact-match balances to trigger false variance alerts. Round currency comparisons to the smallest monetary unit or compare absolute differences against a sub-cent tolerance.
Source Context: financial workbook reconciliation formula audit
Evidence: Standard floating-point documentation demonstrates that base-2 representations of decimal fractions accumulate tiny rounding errors across arithmetic operations.
