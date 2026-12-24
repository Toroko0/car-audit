# Candidate: Cutover Bulk Import Triggering Default Customer Emails

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Running a historical data import with default outbound notification webhooks enabled floods customers with stale welcome or invoice emails. Explicitly disable outbound email, SMS, and webhook triggers inside the migration runbook before bulk loading, and re-enable them only after post-cutover parity checks pass.
Source Context: Platform migration bulk-load incident on a multi-tenant billing service
Evidence: Production cutover audits show default event-driven notification hooks fire on historical record inserts unless explicitly suppressed during migration mode.
