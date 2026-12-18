# Candidate: Cron Job Catch-Up Scheduler Thundering Herd Spike

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Waking up from downtime with catch-up execution enabled fires all missed cron job intervals simultaneously, overloading database connection pools. Cap catch-up run limits or execute only the latest missed interval.
Source Context: Distributed cron job scheduler service recovery handler
Evidence: System downtime of 1 hour triggered 60 rapid back-to-back cron invocations, exhausting DB pool.
