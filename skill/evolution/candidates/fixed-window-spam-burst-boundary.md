# Candidate: Enforce Moderation Rate Limits Only on Fixed Clock Boundaries

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: When anti-spam counters reset sharply on the top of each minute or hour, automated abusers can double the intended posting cap by bursting right before and after the reset; use sliding-window or token-bucket limits layered with account trust signals.
Source Context: Automated abuse protection across high-volume public discussion feeds
Evidence: Reliability engineering guidance notes that fixed-window rate limiters permit double-burst spikes across clock-boundary resets.
