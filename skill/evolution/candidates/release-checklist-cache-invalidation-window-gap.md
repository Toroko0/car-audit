# Candidate: Release Checklist Omitting Staggered Cache Invalidation Ordering

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Deploying new application assets while edge caches retain stale references causes partial UI breakage and failed API calls during the expiry window. Add an explicit post-deploy cache purge step and verify versioned asset hashes before signing off release completion.
Source Context: Web service production rollout checklist spanning static asset buckets and edge caching layers
Evidence: Site reliability guidance treats cache invalidation timing and rollout ordering as explicit release verification steps.
