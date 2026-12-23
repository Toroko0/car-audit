# Candidate: Fixed Midnight Rate Quota Allows Double Burst Abuse

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: Enforcing anti-spam posting quotas on a fixed daily UTC reset lets coordinated attackers send twice the intended volume by splitting bursts immediately before and after midnight. Replace fixed calendar-window counters with sliding-window rate limits and adaptive cooldowns.
Source Context: High-volume online forum defending automated submission queues against coordinated spam campaigns
Evidence: Google SRE operational guidance recommends rolling window evaluation to avoid blind spots and spikes at discrete calendar boundary resets.
