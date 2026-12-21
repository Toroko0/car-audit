# Candidate: Expense Workflow Missing Duplicate Invoice Detection
Target: playbooks/operations-and-logistics/workflows-and-processes/procurement-and-expense-workflows.md
Rule: Entering vendor bills manually across email and Slack requests lets slightly re-sent PDFs pass approval twice. Enforce unique vendor-plus-invoice-number checks prior to releasing payment batches.
Source Context: Accounts payable invoice approval workflow
Evidence: Vendor receives two identical wire transfers after an automated reminder re-sent the invoice.
