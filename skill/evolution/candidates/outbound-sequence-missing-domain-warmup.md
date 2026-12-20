# Candidate: High-Volume Cold Outbound Without Domain Warmup or DMARC
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Launching high-volume cold email sequences from a newly registered domain without SPF, DKIM, DMARC alignment and gradual volume ramp-up triggers spam-filter throttling and burns sender reputation across the primary domain. Send from isolated warmed subdomains with strict bounce and complaint caps.
Source Context: outbound sales email automation
Evidence: Bulk first-day sends from unauthenticated domains exhibit elevated spam-folder placement and permanent bounce rates that degrade inbox deliverability for weeks.
