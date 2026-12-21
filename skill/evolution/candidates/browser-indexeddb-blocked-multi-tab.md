# Candidate: Browser IndexedDB Upgrade Blocking Open Tabs
Target: playbooks/technology/software/frontend/browser-apis-and-storage.md
Rule: Incrementing IndexedDB schema versions without closing stale connections in onversionchange leaves new tabs hung forever waiting for upgrade locks. Handle blocked events gracefully and notify older tabs to reload.
Source Context: Multi-tab web app offline storage migration
Evidence: Returning users with pinned tabs hit an endless spinner after a frontend schema deploy.
