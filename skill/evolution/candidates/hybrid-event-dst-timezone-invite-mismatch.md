# Candidate: Hybrid Event Calendar Invite Using Wrong Timezone
Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: Listing session times in static prose without an ICS calendar invite referencing IANA timezones causes one-hour drift across daylight-saving boundaries. Send timezone-aware calendar invites for every broadcast.
Source Context: Global hybrid event scheduling communication
Evidence: European attendees join a live webinar an hour late during a mismatched DST week.
