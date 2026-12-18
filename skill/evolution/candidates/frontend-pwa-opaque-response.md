# Candidate: Opaque Response Cache Quota
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Avoid caching opaque responses (cross-origin without CORS) in Service Workers, as browsers heavily pad their storage quota limits.
Source Context: Third party font caching
Evidence: The application exceeded its local storage quota immediately because a cached opaque font file was padded to 7 Megabytes.
