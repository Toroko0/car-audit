# Candidate: Outbound Email Missing Custom Tracking Domain
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Sending cold sequences with shared ESP tracking links inherits spam reputation from unrelated senders on the same redirect host. Configure a dedicated custom tracking subdomain or disable click wrapping.
Source Context: Outbound sales email deliverability setup
Evidence: Inbox placement improves sharply after replacing shared redirect links with direct branded URLs.
