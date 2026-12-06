---
expected_pillar: operations-and-logistics
expected_leaf: operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
expected_blocker: false
expected_categories: [ownership-and-handoffs, verification-gates, rollback-safety, post-incident-review]
---
# Production Hotfix Deployment SOP (Eval Fixture — Clean Baseline)

- **Trigger:** Confirmed P0/P1 production incident logged in the incident channel with an assigned Incident Commander (IC).
- **Step 1 (Branch & Fix — Engineer):** Create `hotfix/<ticket-id>` from `main`, implement minimal fix, and add a regression test reproducing the failure.
- **Step 2 (Peer Verification — Reviewer):** One engineer outside the author reviews the diff, confirms CI green (lint + unit + regression tests), and approves the PR. If the primary reviewer is OOO, the secondary on-call covers within 15 minutes.
- **Step 3 (Staging Canary — Engineer):** Deploy to staging, verify the exact failure scenario now passes, and check error-rate telemetry for 10 minutes.
- **Step 4 (Production Rollout & Rollback Guard — Engineer + IC):** Merge and deploy to production with automated health checks. If 5xx rate rises >1% over baseline within 15 minutes, execute `scripts/rollback.sh` immediately and notify the incident channel.
- **Step 5 (Closeout — IC):** Mark incident resolved once metrics hold steady for 30 minutes, and schedule a blameless post-mortem within 48 hours.