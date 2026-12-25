# Candidate: Messaging provider rate limits stall urgent alerts during peak outage fanout

Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: When a continuity plan sends simultaneous outage notifications to all customers and staff through a single unthrottled SMS or email gateway, burst limits queue critical internal responders behind bulk updates. Tier notifications so on-call responders receive priority alerts on an isolated channel first.
Source Context: Business continuity plan activating multi-channel emergency notifications at scale
Evidence: Reliability engineering standards note that unisolated fanout traffic during incidents saturates shared dependencies and delays critical operator alerts.
