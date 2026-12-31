---
expected_pillar: technology
expected_leaf: technology/software/infra-and-sre/feature-flags-and-progressive-rollouts.md
expected_file: config/feature-flags-rollout-plan.yaml
expected_blocker: true
expected_categories: [unsafe-default-timeout, unsalted-bucket, slow-kill-switch-ttl, irreversible-stateful-flag]
---
# Draft: Feature Flag & Progressive Rollout Config

## Evaluation Defaults & Bucketing
- Call `isEnabled("new_checkout_flow")` with no explicit safe fallback default so a timeout against the feature-flag provider defaults to `true` and enables the unfinished path.
- Bucket both the new pricing rollout and the checkout rewrite using raw `sha256(user_id) % 100 < 10` with no per-flag salt so the same 10% cohort gets both changes simultaneously.

## Kill-Switch & Rollback Behavior
- Cache kill-switch flag rules at the CDN edge for 60 minutes with no push invalidation or manual override path during an incident.
- Toggle writes to an incompatible new database schema behind a single boolean feature flag without dual-writing or read compatibility on rollback.
