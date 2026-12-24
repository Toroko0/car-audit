# Candidate: Expense Cutoff Using Local Submission Time Instead of UTC Close

Target: playbooks/operations-and-logistics/workflows-and-processes/procurement-and-expense-workflows.md
Rule: When month-end expense cutoffs evaluate employee local timezones instead of one canonical UTC close timestamp, late receipts slip into the wrong fiscal period and distort accruals. Enforce a single UTC cutoff deadline with automated period-lock routing to the next open ledger cycle.
Source Context: Multi-region finance operations team closing monthly employee reimbursement ledgers
Evidence: Verified accrual variance patterns across distributed teams submitting expense reports near midnight on month-end boundaries
