# Candidate: Big-Bang System Cutovers Without Parallel Run Hide Data Gaps
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Switching all users directly to a replacement system overnight without a parallel shadow-run period prevents reconciling subtle edge-case discrepancies before legacy shutdown. Run both systems in parallel with automated diff checks and keep a tested rollback switch active until parity holds.
Source Context: enterprise platform migration operations
Evidence: Retiring the legacy billing engine during a weekend cutover exposed unmapped tax rules only after customer invoices had already been dispatched.
