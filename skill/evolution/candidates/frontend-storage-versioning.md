# Candidate: Missing Storage Versioning
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Include a schema version key in cached local storage data and actively purge or migrate old keys when deploying breaking state structure changes.
Source Context: Redux persist configuration
Evidence: A new deployment changed the `user` object structure, causing thousands of returning users to see a white screen until they cleared their cookies.
