# Candidate: Active Warehouse Cycle Counts Double-Count In-Transit Stock
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Executing physical cycle counts while receiving docks and picking waves stay active without transaction cutoffs either double-counts staged goods or drops picked items, corrupting system inventory. Pause movement in the counted zone or reconcile open pick-and-putaway receipts against the count timestamp.
Source Context: Fulfillment warehouse periodic inventory reconciliation process
Evidence: Reconciling counts against unpaused ledger snapshots produces recurring phantom shrinkage and forces repeat recounts across high-velocity bins.
