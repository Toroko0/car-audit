---
expected_pillar: operations-and-logistics
expected_leaf: operations-and-logistics/community-and-moderation/appeals-ban-evasion-and-restorative-ops.md
expected_file: plans/community-appeals-and-ban-evasion-policy.md
expected_blocker: true
expected_categories: [self-reviewed-appeals, ip-only-evasion-ban, mutable-evidence-links, leaked-detection-heuristics]
---
# Draft: Community Appeals & Ban-Evasion Operations Plan

## Review Workflow
- Route contested account bans straight back to the original enforcing moderator so they can decide quickly without extra handoffs.
- Store only live message URLs in the appeal ticket rather than capturing frozen evidence snapshots at enforcement time.

## Evasion & Notifications
- Permanently auto-ban every new account sharing an IP address with a previously banned user, with no human review or shared-network exception.
- Quote the exact internal ban-evasion detection rules and reporter usernames inside automated rejection emails.
