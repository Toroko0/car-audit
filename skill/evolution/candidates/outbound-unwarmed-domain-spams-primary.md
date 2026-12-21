# Candidate: High-Volume Cold Outreach From Unwarmed Domains Ruins Deliverability
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Configure SPF, DKIM, and DMARC alignment on a dedicated secondary sending domain and ramp volume gradually over several weeks before launching outbound sequences. Sending large cold campaigns from a new or primary corporate domain lands messages in spam and degrades transactional email reputation.
Source Context: Outbound sales team spinning up automated prospecting sequences from the main company domain
Evidence: Sudden volume spikes triggered spam-folder placement across both cold outreach and customer password-reset emails; isolating prospecting onto a warmed secondary domain restored inbox placement across both streams.
