# Candidate: Team Reorgs Announced Without Documented Interface Ownership Contracts
Target: playbooks/business-and-finance/org-and-governance/org-reorgs-and-team-topologies.md
Rule: Before announcing a team reorganization, map shared services, on-call rotations, and API ownership handoffs in writing between outgoing and incoming leads. Restructuring reporting lines without explicit boundary ownership creates orphaned alerts and dropped deliverables.
Source Context: Engineering department splitting a monolith squad into three stream-aligned teams
Evidence: Critical batch-job alerts went unowned for two weeks after the split because neither team claimed the legacy scheduler; writing explicit ownership matrices before reorg day prevented coverage gaps.
