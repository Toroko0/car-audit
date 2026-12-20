# Candidate: Supplier Reorder Point Uses Average Lead Time Ignoring Variance
Target: playbooks/operations-and-logistics/supply-and-delivery/supplier-and-lead-time-risk.md
Rule: Computing safety stock strictly from mean supplier shipping days causes stockouts every time customs delays or seasonal congestion hit tail delivery durations. Base reorder points on upper-percentile observed lead times rather than simple averages.
Source Context: Inventory replenishment and supplier lead-time safety stock model
Evidence: Fast-moving SKUs run out repeatedly ahead of restock deliveries whenever shipments slip into peak seasonal delays.
