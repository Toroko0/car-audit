# Candidate: Ad Conversion Pixel Firing on Page Reload
Target: playbooks/business-and-finance/growth-and-sales/paid-acquisition-and-attribution.md
Rule: Firing client-side conversion pixels on receipt page loads without an event deduplication ID double-counts customers who refresh or bookmark confirmations. Pass unique transaction IDs or move events server-side.
Source Context: Paid acquisition conversion tracking setup
Evidence: Ad dashboard reports twice as many signups as new rows created in the billing database.
