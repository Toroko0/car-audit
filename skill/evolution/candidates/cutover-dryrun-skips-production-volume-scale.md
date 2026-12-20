# Candidate: Cutover Rehearsal Skips Realistic Production Data Volume Check
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Timing data-migration dry runs exclusively on tiny synthetic staging subsets underestimates index rebuilds, lock durations, and backfill windows by orders of magnitude during live cutover. Rehearse migrations against anonymized full-scale production clones before approving maintenance windows.
Source Context: Production database or ERP migration dress-rehearsal checklist
Evidence: A migration script finishing in five minutes on staging exceeds its six-hour live window due to unbenchmarked full-table size.
