# Candidate: Cron Timezone Drift
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Always configure cron schedules and automated job triggers using UTC to prevent disruptions during Daylight Saving Time transitions.
Source Context: Daily reporting cron job
Evidence: The daily financial report ran twice in one day when the server clocks rolled back for DST.
