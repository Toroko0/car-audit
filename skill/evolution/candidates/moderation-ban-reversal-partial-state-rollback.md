# Candidate: Reversing False Bans Without Restoring Prior Account State

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: When moderation workflows unban a falsely flagged account without restoring removed posts, role badges, or trust-score history, legitimate users stay silently throttled by downstream spam filters. Implement an atomic appeal-reversal action that reverts every side effect applied during the automated hold.
Source Context: community trust and safety workflow for overturning false-positive suspensions
Evidence: Platform community safety guidance recommends clear moderation review and full account restoration after errors
