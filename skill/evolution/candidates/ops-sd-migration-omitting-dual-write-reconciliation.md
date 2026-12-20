# Candidate: System Migration Cutover Skipping Dual-Write Parity Checks
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: When a database or platform migration switches read traffic directly after initial backfill without running continuous dual-write checksum comparisons, silent drift corrupts records; verify automated parity diffs for 48 hours before cutover.
Source Context: Data migration cutover review
Evidence: Missing update triggers during backfill left stale rows undetected until customer support reports arrived.
