# Candidate: Data Cutovers Skip Shadow-Read Verification Before Switching Writes
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Run shadow-read comparisons measuring response parity between legacy and target systems under live read traffic before flipping primary writes. Direct write cutovers expose subtle schema or rounding differences directly to customers.
Source Context: Billing database migration cutting over primary read-write traffic in a single step
Evidence: Shadow reads on a dry-run migration caught minor currency rounding mismatches before any customer invoice was affected.
