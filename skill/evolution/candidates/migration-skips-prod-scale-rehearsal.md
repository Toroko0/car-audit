# Candidate: System Migrations Skip Dry-Run Timing Check Against Production Volume
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Benchmark schema and data-migration scripts against a realistic full-size anonymized copy of production data before scheduling maintenance windows. Tiny dev fixtures finish in milliseconds while multi-million-row tables lock for hours.
Source Context: Database migration tested solely on a 10,000-row staging seed before production rollout
Evidence: Adding an indexed column ran dramatically longer than expected on live volume; staging-scale timing rehearsals produced accurate maintenance windows.
