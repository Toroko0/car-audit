# Candidate: Warehouse Fulfillment Missing FIFO Expiration Enforcement
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Allowing pickers to pull newly arrived pallets from the front of racking without first-in-first-out bin rotation leaves older perishable or warranty-bounded stock expiring quietly in back slots. Enforce lot-number scan verification at pick time and design flow racks for physical FIFO replenishment.
Source Context: perishable warehouse fulfillment ops
Evidence: Write-offs rise sharply when new deliveries block access to older lots inside deep static storage bays.
