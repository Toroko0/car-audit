# Candidate: Silent Refresh Iframe Block
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Handle `X-Frame-Options` and partitioned cookie restrictions gracefully when using hidden iframes for silent OAuth2 token refresh.
Source Context: Silent JWT token rotation
Evidence: Tokens expired unexpectedly in Safari because cross-site tracking prevention blocked the hidden iframe from sending the session cookie.
