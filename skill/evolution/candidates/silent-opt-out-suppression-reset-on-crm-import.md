# Candidate: Default CSV re-imports overwrite prior unsubscribe flags and re-mail opted-out leads

Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: When an outbound tool imports a refreshed prospect list with default upsert settings, blank consent columns can wipe existing suppression flags and resend emails to contacts who previously opted out. Maintain a separate immutable global suppression list and check every export against it before launching sequences.
Source Context: B2B sales outreach workflow refreshing prospect lists inside an email sequencing tool
Evidence: Commercial email and advertising compliance guidance require honoring opt-out requests permanently across future campaign sends.
