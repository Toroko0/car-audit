# Candidate: Launch Plan Forgetting Pricing Page Cache Purge
Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Announcing new pricing or product tiers before purging edge CDN caches serves mismatched legacy pages to early visitors clicking launch links. Include explicit cache-invalidation checks on every go-live runbook.
Source Context: Public product launch web ops checklist
Evidence: Launch-day visitors see retired pricing figures cached for hours behind the edge proxy.
