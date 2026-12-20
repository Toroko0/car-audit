# Candidate: Pagination Canonical Tag Loop
Target: playbooks/business-and-finance/growth-and-sales/landing-pages-and-funnels.md
Rule: Forcing the canonical tag on all paginated archive pages (e.g., ?page=2, ?page=3) to point strictly to the first page (?page=1) tells search engines to ignore all deep content entirely. Fix: Ensure paginated URLs have self-referencing canonical tags (e.g., ?page=2 canonicals to ?page=2) while using el="next" and el="prev" where applicable.
Source Context: optimizing a long e-commerce product category page for search crawlers.
Evidence: Organic traffic to specific, niche products drops to zero because the Googlebot stopped crawling past the first 20 items in the category.
