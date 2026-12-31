---
expected_pillar: operations-and-logistics
expected_leaf: operations-and-logistics/workflows-and-processes/reverse-logistics-returns-and-rma-operations.md
expected_file: docs/rma-returns-reverse-logistics-sop.md
expected_blocker: true
expected_categories: [auto-restock-no-inspection, instant-refund-fraud, hazmat-return-air-label, missing-lot-telemetry]
---
# Draft: Product Returns & RMA Reverse Logistics SOP

## Inbound Handling & Refunds
- Automatically return every inbound box to live pickable inventory on carrier delivery scan with zero physical inspection, accessory check, or factory-reset data wipe.
- Issue instant full refunds automatically as soon as the customer prints a prepaid return label, even for high-value serialized hardware, with no weight or serial-number check.

## Safety & Quality Feedback
- Email a generic overnight air return label for every hardware ticket without screening for swollen or damaged lithium-ion batteries.
- Log all returned items under a single "other / defective" reason code without capturing manufacturing lot or firmware version so warehouse staff keep shipping from the same batch.
