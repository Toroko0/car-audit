# Candidate: Safety Stock Calculated Without Supplier Lead-Time Variance
Target: playbooks/operations-and-logistics/supply-and-delivery/supplier-and-lead-time-risk.md
Rule: Compute inventory reorder points using both demand variance and supplier lead-time standard deviation rather than average lead times alone. Relying on mean shipping duration leaves fulfillment exposed to stockouts whenever port or carrier delays spike.
Source Context: Hardware fulfillment team reordering components using fixed 30-day average transit times
Evidence: A two-week customs delay drained average-based safety stock and halted assembly; updating reorder formulas to incorporate historical lead-time variance absorbed subsequent shipping spikes without stockouts.
