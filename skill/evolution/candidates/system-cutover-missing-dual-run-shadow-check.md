# Candidate: System Cutover Missing Dual-Run Shadow Check
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Flipping production traffic straight to a rewritten backend without shadowing real requests against the legacy system leaves subtle calculation discrepancies hidden until customers complain; run parallel shadow diffs before cutover.
Source Context: Billing engine migration cutover plan
Evidence: Shadow traffic comparison exposed rounding differences on regional tax exemptions before live invoicing switched over.
