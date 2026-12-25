# Candidate: Silent timezone shift during cutover window

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Scheduling a live data migration in local wall-clock time without UTC anchors silently shifts cron jobs, token expiries, and log ordering across regional nodes. Convert every cutover milestone, freeze window, and batch schedule to UTC before execution.
Source Context: Enterprise database and platform migration runbooks
Evidence: Distributed reliability engineering guidance standardizes on UTC timestamps to eliminate ambiguity during coordinated cutovers.
