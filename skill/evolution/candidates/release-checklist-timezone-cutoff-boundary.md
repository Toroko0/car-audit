# Candidate: Release Checklist Missing Explicit UTC Maintenance Cutoffs

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Listing go-live and freeze times in ambiguous local time causes midnight date rollovers and mismatched handoffs across distributed release teams. Pin every checklist gate, smoke window, and rollback deadline to explicit ISO UTC timestamps before release approval.
Source Context: Release coordinator scheduling a multi-region software rollout across international engineering teams.
Evidence: Production release engineering guidance standardizes automated rollout windows and coordination milestones around unambiguous timestamps.
