# Candidate: RFC Review Deadlines Without UTC and Business-Day Windows

Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Setting a 48-hour RFC comment deadline in a single local timezone silently cuts off geographically distributed reviewers across weekends or holidays. Always publish review cutoffs in UTC with at least three full business days covering every affected team region before closing for sign-off.
Source Context: Distributed engineering organization reviewing a cross-region storage proposal across multiple timezones
Evidence: Standard review calendars show a 48-hour window opened late Friday locally leaves zero overlapping business hours for distant teams.
