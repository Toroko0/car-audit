# Candidate: QA Checklists Skip Mobile Viewport Smoke Pass Before Web Launches
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Include at least one real small-screen mobile viewport pass checking navigation menus, sticky footers, and form inputs inside every web release checklist. Desktop-only sign-off misses clipped modals and overlapping cookie banners affecting mobile users.
Source Context: Marketing site update approved on widescreen monitors breaking mobile checkout submit buttons
Evidence: A sticky banner hid the mobile submit button for half a day post-launch; adding a mandatory mobile smoke check caught viewport overlaps before deploy.
