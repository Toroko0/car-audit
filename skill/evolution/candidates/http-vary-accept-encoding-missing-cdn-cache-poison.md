# Candidate: Missing Vary Accept-Encoding corrupts shared CDN cache

Target: playbooks/technology/software/data/caching-and-search.md
Rule: Serving gzip or brotli compressed responses without `Vary: Accept-Encoding` lets shared proxies and CDNs cache one encoding and serve it to clients expecting another. Always emit `Vary: Accept-Encoding` on content-negotiated responses.
Source Context: Reverse proxy or CDN caching compressed API or static asset responses
Evidence: Without `Vary: Accept-Encoding`, a cached brotli payload can be returned to a client that only requested `gzip` or uncompressed content.
