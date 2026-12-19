# Candidate: System Cutover Missing Go-No-Go Rollback Cutoff
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Executing a production cutover without a hard rollback deadline and tested reverse-sync path leaves teams trapped in a partially migrated state when post-cutover defects emerge. Define an explicit go-no-go cutoff time and dry-run rollback before cutover.
Source Context: Enterprise ERP and platform cutover execution
Evidence: Teams miss maintenance windows debating fixes forward when no pre-agreed rollback trigger time exists
