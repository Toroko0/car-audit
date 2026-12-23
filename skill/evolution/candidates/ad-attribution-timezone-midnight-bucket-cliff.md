# Candidate: Mixing ad-platform and billing timezones skews daily ROAS at midnight boundaries

Target: playbooks/business-and-finance/growth-and-sales/paid-acquisition-and-attribution.md
Rule: Joining ad spend aggregated in one account timezone against revenue timestamps stored in UTC creates artificial daily spikes and drops around midnight and daylight-saving transitions. Normalize both cost and conversion logs to UTC before computing daily payback ratios.
Source Context: Multi-region marketing team reconciling daily paid acquisition spend and revenue
Evidence: FTC advertising and marketing guidance emphasizes accurate, verifiable performance claims derived from consistent measurement windows.
