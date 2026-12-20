# Candidate: Cloud Cost Allocation Ignoring Shared Idle Overhead
Target: playbooks/business-and-finance/finance-and-economics/budgeting-and-cost-allocation.md
Rule: Allocating cloud bills strictly by tagged active compute usage hides shared networking, idle clusters, and untagged control-plane spend from product unit economics. Reconcile one hundred percent of the invoice by distributing untagged and shared overhead proportionally to driver metrics.
Source Context: multi-tenant cloud finops chargeback
Evidence: Reported gross margins per product line appear higher than actual finance ledger totals whenever unallocated shared infrastructure remains outside cost allocation rules.
