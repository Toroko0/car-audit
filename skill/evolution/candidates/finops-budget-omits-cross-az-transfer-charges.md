# Candidate: Cloud FinOps Budget Omits Idle Cross-AZ Data Transfer Fees
Target: playbooks/business-and-finance/finance-and-economics/budgeting-and-cost-allocation.md
Rule: Estimating cloud infrastructure budgets solely from instance and storage pricing overlooks silent cross-availability-zone and NAT gateway data transfer charges that scale steeply with chatty services. Include network egress tags and transfer-cost line items in every service budget review.
Source Context: Annual cloud infrastructure FinOps budget and cost allocation model
Evidence: Production cloud bills exceed forecast significantly despite steady compute sizing due to unbudgeted inter-zone replication traffic.
