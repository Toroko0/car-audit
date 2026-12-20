# Candidate: Blocked Database Upgrade
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Listen for the "versionchange" event and close open database connections immediately to allow background tabs to upgrade the schema.
Source Context: Progressive Web App schema migration
Evidence: The new application deployment hung indefinitely for users who had an older tab open in the background holding a lock on the database.
