# Candidate: Release QA Checklist Skipping Mobile Viewport Checks
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: When a release checklist verifies critical flows only on wide desktop browsers without testing small mobile viewports and touch targets, sticky headers or modals block mobile checkout; require at least one 375px viewport smoke pass per release.
Source Context: Web release QA audit
Evidence: A sticky banner covered the mobile submit button for hours after passing desktop-only QA.
