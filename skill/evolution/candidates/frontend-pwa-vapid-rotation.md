# Candidate: VAPID Key Rotation Failure
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Handle `pushSubscriptionchange` events to re-subscribe users transparently when browser vendors rotate push subscriptions or VAPID keys expire.
Source Context: Web Push subscription management
Evidence: Thousands of users silently stopped receiving notifications after 6 months because their Chrome push subscriptions naturally expired.
