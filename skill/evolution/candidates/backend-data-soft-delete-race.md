# Candidate: Soft Delete Unique Constraint Race
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Include the deletion timestamp or status flag in unique database constraints to allow recreation of soft-deleted records.
Source Context: User account management
Evidence: A user could not register with their email address because a previously soft-deleted account held the unique constraint.
