# Candidate: Inventory Reorder Alerts Trigger Too Late Without In-Transit Tracking
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Subtract confirmed open purchase orders in transit when computing reorder triggers so teams neither double-order delayed shipments nor pause reorders blindly until shelves hit zero. Blind on-hand formulas cause oscillating gluts and shortages.
Source Context: Fulfillment spreadsheet triggering repeat POs while prior ocean freight remained in transit
Evidence: Overlapping replenishment deliveries filled warehouse aisles past capacity; tracking on-hand plus in-transit stock stabilized inventory smoothly.
