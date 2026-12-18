# Candidate: Search Input Fetch Race Condition Out-of-Order Overwrite

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Executing rapid asynchronous search requests without canceling previous in-flight requests allows slow earlier responses to overwrite newer search results. Use AbortController to cancel stale requests on input change.
Source Context: React search input and auto-complete fetch hook
Evidence: Slow response for query a resolved after fast query ab, replacing valid ab results with stale a results.
