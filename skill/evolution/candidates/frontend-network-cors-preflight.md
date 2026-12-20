# Candidate: Excessive CORS Preflight
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Configure Access-Control-Max-Age on the server to cache CORS preflight OPTIONS requests and reduce client latency.
Source Context: Cross-origin API calls
Evidence: Every single API request took twice as long because the browser issued an uncached OPTIONS request first.
