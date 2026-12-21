# Candidate: Support Macro Sent With Unreplaced Placeholder
Target: playbooks/operations-and-logistics/workflows-and-processes/customer-support-and-escalation.md
Rule: When agents paste templated responses with missing merge fields, customers receive raw bracket tokens that signal careless automation; block sending if unreplaced placeholder markers remain in draft text.
Source Context: High-volume support queue apologizing for a billing outage with generic canned replies
Evidence: Adding a pre-send placeholder warning stopped malformed greeting emails during peak tickets.