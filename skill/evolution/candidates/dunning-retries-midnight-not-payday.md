# Candidate: Dunning Schedules Retry All Invoices at Midnight Ignoring Payday Cycles
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Schedule smart failed-invoice retries aligned around local business hours and mid-month or first-of-month payroll windows rather than clustered midnight sweeps. Timed retries recover substantially more insufficient-funds soft declines.
Source Context: Consumer subscription platform firing all invoice retries strictly at 00:00 UTC
Evidence: Aligning retry timing with business-day banking windows improved involuntary churn recovery cleanly.
