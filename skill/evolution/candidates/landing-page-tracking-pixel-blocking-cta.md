# Candidate: Landing Page Tracking Pixel Blocking CTA
Target: playbooks/business-and-finance/growth-and-sales/landing-pages-and-funnels.md
Rule: Executing third-party conversion pixels synchronously inside submit click handlers blocks navigation when trackers stall or get blocked by extensions; fire analytics asynchronously with sendBeacon and navigate immediately without awaiting the tracker response.
Source Context: Marketing landing page lead capture form
Evidence: Users running ad blockers experienced frozen submit buttons because the redirect waited on a rejected tracking pixel promise.
