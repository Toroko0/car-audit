# Candidate: Rate-Limited Voting Combined With Thread Merges Drops Redirected Votes

Target: playbooks/operations-and-logistics/community-and-moderation/feedback-triage-and-feature-requests.md
Rule: Combining strict per-user vote cooldowns with automated duplicate merges blocks users from transferring votes onto the canonical thread. Exempt merge-triggered vote migrations from rate limits and preserve voter timestamps.
Source Context: Public product feedback portal enforcing anti-spam cooldowns during weekly triage cleanup
Evidence: Separating automated migration writes from interactive user rate limits prevents silent voter loss across merged threads
