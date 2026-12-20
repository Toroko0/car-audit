# Candidate: Product Sunsetting Breaking Downstream Public Webhook URLs
Target: playbooks/business-and-finance/strategy-and-product/pivots-and-sunsetting.md
Rule: Deleting deprecated API endpoints or redirecting legacy domains abruptly without returning structured deprecation headers and clear HTTP 410 responses leaves partner integrations failing silently in retry loops. Emit advance Sunset headers, maintain migration guides, and alert active callers directly by usage logs before cutover.
Source Context: public api deprecation lifecycle
Evidence: Downstream integrators overlook blog announcements and suffer sudden production breaks without automated header warnings and direct outreach.
