# Candidate: Billing Dunning Hard Cut Before Grace Window
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Locking out paying customers on the first failed invoice charge causes avoidable churn from transient bank fraud blocks or expired cards. Run staged smart retries with an explicit grace window and in-app update banner before suspension.
Source Context: SaaS subscription revenue recovery flow
Evidence: Active enterprise accounts lose access overnight due to a single soft card decline.
