# Candidate: Accounting Invoices Reusing Sequence Numbers
Target: playbooks/business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance.md
Rule: Generating overlapping invoice numbers across billing systems or calendar resets triggers tax audit flags and duplicate payment rejections at enterprise AP desks. Enforce globally unique monotonic invoice sequences.
Source Context: B2B SaaS accounting invoice numbering
Evidence: Enterprise buyer's AP portal rejects a legitimate annual renewal as a duplicate invoice ID.
