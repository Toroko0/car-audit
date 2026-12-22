# Candidate: Include Lead-Time Variance in Safety Stock Calculations
Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: Compute safety stock using both demand standard deviation and supplier lead-time standard deviation under the square root (`Z * sqrt(LT * sigma_d^2 + d^2 * sigma_LT^2)`) in matching time units; ignoring lead-time variance under-buffers unreliable suppliers and triggers stockouts.
Source Context: Replenishment planning for SKU inventory with variable supplier deliveries
Evidence: Using only `Z * sigma_d * sqrt(LT)` assumes fixed delivery times, leaving zero buffer when a supplier slips from 10 days to 15 days at steady demand.
