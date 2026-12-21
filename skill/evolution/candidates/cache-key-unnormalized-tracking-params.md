# Candidate: Caching Layer Uses Dynamic Query Params Without Whitelist Normalization
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Normalize and allowlist cache-key query parameters before storing responses inside shared HTTP or CDN caches. Letting arbitrary tracking parameters like utm tags create distinct keys collapses cache hit ratios and enables memory bloat.
Source Context: Public documentation endpoint caching full raw request URLs including marketing query tags
Evidence: Campaign links fragmented identical pages into thousands of duplicate cache entries; stripping non-semantic query parameters restored high cache hit ratios immediately.
