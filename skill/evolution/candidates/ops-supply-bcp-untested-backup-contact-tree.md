# Candidate: BCP Runbooks Hosted Inside Primary Outage Domain
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: Hosting business continuity plans and incident contact trees solely inside the primary SSO or chat workspace makes recovery instructions inaccessible during an identity or SaaS outage. Maintain an out-of-band offline copy and secondary alert channel.
Source Context: Business continuity and crisis communications
Evidence: Responders cannot reach escalation contacts when corporate SSO or primary messaging is the system experiencing the outage
