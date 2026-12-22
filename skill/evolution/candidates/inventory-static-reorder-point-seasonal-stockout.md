# Candidate: Fixed Reorder Points Ignore Seasonal Demand Spikes
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Using static year-round reorder points based on trailing average sales depletes warehouse stock ahead of predictable holiday or promotional surges. Recalculate dynamic safety stock using seasonal demand forecasts and supplier lead-time variance ahead of peak windows.
Source Context: e-commerce inventory replenishment planning
Evidence: Static reorder thresholds left top-selling SKUs out of stock for two weeks during peak seasonal demand despite unchanged supplier turnaround times.
