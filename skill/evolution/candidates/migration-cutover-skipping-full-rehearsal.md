# Candidate: Migration Cutover Skipping Full Dress Rehearsal
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Sizing maintenance windows from toy staging databases hides multi-hour bulk transfer and index-rebuild durations until live cutover night. Rehearse once against a full production-scale snapshot first.
Source Context: Large database and platform cutover planning
Evidence: Scheduled two-hour migration stretches past sunrise during unanticipated table copy time.
