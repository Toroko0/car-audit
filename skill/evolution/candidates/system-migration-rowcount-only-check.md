# Candidate: System Migration Missing Data Reconciliation Checksum
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Validating database or file migrations solely by matching row counts overlooks encoding corruption, dropped decimals, and NULL swaps. Compare aggregate sums and sampled cryptographic checksums across source and target.
Source Context: Production system migration verification
Evidence: Migrated invoices match row counts yet show rounded totals after a decimal cast bug.
