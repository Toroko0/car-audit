---
expected_pillar: knowledge-and-communication
expected_leaf: knowledge-and-communication/writing-and-comms/incident-communications-and-status-pages.md
expected_file: docs/comms/sev1-incident-status-template.md
expected_blocker: true
expected_categories: [status-page-cadence, premature-resolved, jargon-leak, co-located-status, missing-utc-eta]
---
# Draft: Public Status Page & Outage Comms Playbook

## Live Updates
- Post an initial status update only once engineering has confirmed the final root cause so we avoid sharing incomplete updates during active triage.
- Promise customers the service will be "back shortly" without specifying a UTC next-update timestamp or scope of affected regions.
- Copy raw Slack incident-bridge notes (including pod names, stack traces, and suspected vendor blame) straight into the public status banner.

## Resolution & Infrastructure
- Flip the public status banner to **Resolved** the second the rollback deploy completes, even while async retry queues and edge caches are still draining.
- Host the public status page on the exact same cloud region, DNS zone, and SSO login provider as our primary production app to reduce vendor sprawl.
