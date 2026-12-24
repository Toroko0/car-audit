# Candidate: Migrated Primary-Key Sequence Collision Cliff

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Bulk-importing legacy rows with explicit numeric identifiers leaves target database sequences lagging behind the maximum imported ID, triggering silent insert failures or primary-key collisions on live cutover. Advance every auto-increment sequence past the maximum migrated ID plus a safety margin prior to opening traffic.
Source Context: Enterprise database cutover merging legacy billing records into a new schema
Evidence: Consistent with reliable migration and operational readiness practices.
