# Candidate: Warehouse Receiving Skipping Blind PO Count Check
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Accepting inbound pallet deliveries purely off printed packing slips hides short-shipped units until order picking fails weeks later. Count received cartons independently against purchase orders before booking stock.
Source Context: Warehouse inbound receiving QA procedure
Evidence: Fulfillment discovers twenty missing units from a supplier shipment closed as complete.
