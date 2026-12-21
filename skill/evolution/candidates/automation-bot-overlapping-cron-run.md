# Candidate: Scheduled Automation Bot Overlapping Previous Run
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Triggering recurring sync bots blindly on short schedules lets slow runs overlap and race over the same rows or rate limits. Guard every scheduled job with an explicit non-blocking lock or concurrency cap.
Source Context: Backend scheduled automation worker safety
Evidence: Two simultaneous export jobs collide during a slow upstream window and double-post records.
