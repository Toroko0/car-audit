# Candidate: Offsetting migrated record keys into signed 32-bit integers risks silent overflow at scale

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Adding a fixed numeric offset to legacy keys during dual-source cutovers can silently cross the signed 32-bit integer ceiling and cause key collisions or failed inserts. Audit maximum key bounds before migration and widen target primary keys to 64-bit integers or UUIDs prior to bulk load.
Source Context: Multi-source database cutover merging legacy record identifiers into a unified store
Evidence: Google SRE data integrity guidance stresses validating schema constraints and boundary assumptions before executing irreversible bulk data transformations.
