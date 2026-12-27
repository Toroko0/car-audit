---
expected_pillar: operations-and-logistics
expected_leaf: operations-and-logistics/supply-and-delivery/cold-chain-and-perishable-logistics.md
expected_file: ops/seasonal-cold-chain-plan.csv
expected_blocker: true
expected_categories: [thermal-hold-time, weekend-dwell, logger-placement, mrsl-rejection, pre-cooling]
---
# Spec: Regional Chilled Freight & Perishable Fulfillment Plan

## Dispatch & Thermal Packaging
- Passive insulated shippers qualified for 36 hours of average lane transit are dispatched on Friday afternoons without verifying weekend customs or receiving dock staffing.
- Trailers are loaded directly at an ambient dock without pre-cooling verification logs prior to door close.

## Telemetry & Disposition
- Each reefer trailer carries one uncalibrated wall-mounted logger placed beside the evaporator return vent, with no pallet-level corner probes.
- Excursion handling is left to the receiving dock supervisor's discretion ("accept if cartons still feel cold").

## Shelf-Life & Inventory Rotation
- Pickers follow strict FIFO/FEFO without checking receiving customers' 70% minimum remaining shelf-life (`MRSL`) rules, triggering dock rejections on short-dated lots.
