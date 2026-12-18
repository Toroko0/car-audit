# Candidate: Header Versioning Caching Bug
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Ensure reverse proxies and CDNs include the API version header in the cache key (Vary) when using header-based versioning.
Source Context: API gateway caching configuration
Evidence: v2 clients sporadically received v1 payload structures because the CDN cached responses solely by URL.
