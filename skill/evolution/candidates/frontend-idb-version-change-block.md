# Candidate: Blocked Schema Migration
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Listen for the `versionchange` event on active database connections and immediately call `db.close()` so other tabs can apply schema migrations.
Source Context: PWA IndexedDB upgrade
Evidence: Users who had the app open in multiple tabs could not receive the new update because the old tabs held a lock preventing the database upgrade.
