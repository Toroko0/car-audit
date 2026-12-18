# Candidate: Automation Bot Dry-Run Mode Mutation Execution Leak

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Executing automated database or API mutations before validating dry_run configuration flags allows test runs to modify live production records. Wrap all side-effect calls in strict dry-run conditional checks.
Source Context: Bulk maintenance automation script dry-run runner
Evidence: Running cleanup bot with dry-run=true deleted live user accounts because dry-run check was missing.
