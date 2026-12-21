# Candidate: BCP Disaster Drills Run Only Tabletop Slides Without Failover Test
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: Execute at least one live technical failover or communication-tree ping test annually rather than relying strictly on slide-based tabletop walkthroughs. Unverified assumptions fail immediately when backup phone bridges or DNS records turn stale.
Source Context: Business continuity plan reviewed annually in a conference room with zero live failover check
Evidence: A real regional outage exposed expired secondary DNS credentials untouched for two years; adding annual live failover pings surfaced stale configs early.
