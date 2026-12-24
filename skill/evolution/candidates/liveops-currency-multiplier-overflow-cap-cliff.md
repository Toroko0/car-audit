# Candidate: LiveOps Currency Multipliers Exceeding Counter Limits

Target: playbooks/technology/games-and-interactive/ttrpg-campaigns-and-liveops.md
Rule: Stacking seasonal reward multipliers on long-running campaign accounts can overflow fixed-width currency or experience counters into negative balances or silently truncate payouts. Enforce saturating arithmetic caps, validate reward formulas against maximum stacked bonuses before release, and log capped deltas.
Source Context: Long-running seasonal live event granting stacked percentage bonuses to veteran player accounts
Evidence: Boundary testing shows unguarded integer accumulation wraps or truncates once combined multipliers cross counter limits.
