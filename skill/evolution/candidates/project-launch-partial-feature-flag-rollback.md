# Candidate: Partial Feature Flag Rollback Desync

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Reverting a failed launch by disabling only the frontend flag leaves background schema migrations and webhooks mutating data in the new format. Pair every launch flag with an idempotent rollback plan that safely drains or pauses downstream writers first.
Source Context: staged software service launch rollback procedure
Evidence: Site reliability engineering release guidance recommends decoupling deployment from release and testing backward-compatible rollback paths before launch.
