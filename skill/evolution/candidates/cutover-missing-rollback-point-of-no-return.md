# Candidate: Cutover Missing Rollback Point-Of-No-Return
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Running a production cutover without a pre-agreed go-no-go deadline and tested rollback trigger leaves teams improvising reversals after writes diverge; define an explicit rollback cutoff time and rehearse reversion on staging before launch.
Source Context: Enterprise system migration weekend runbook
Evidence: An unexpected data transform mismatch appeared two hours after traffic flipped, with no documented criterion deciding whether to roll forward or revert.
