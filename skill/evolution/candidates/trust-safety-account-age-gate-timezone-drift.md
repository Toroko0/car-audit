# Candidate: Using Calendar Dates Instead of Elapsed Hours for Age Gates

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: Evaluating new-account cooldowns with local calendar days instead of UTC elapsed duration lets bots registered just before midnight bypass 24-hour posting restrictions within minutes. Compute trust-age thresholds strictly from monotonic UTC timestamps.
Source Context: Community moderation rule audit for anti-spam cooldown enforcement
Evidence: Accounts created at 23:55 UTC cross into the next calendar date five minutes later, collapsing a nominal one-day quarantine window to near zero.
