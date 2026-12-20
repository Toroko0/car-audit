# Candidate: WorkManager Keep Policy Stale Data
Target: playbooks/technology/software/mobile/offline-first-and-sync.md
Rule: Enqueuing unique work using ExistingWorkPolicy.KEEP ignores the new work request if an existing uncompleted chain has the same name. Fix: Use ExistingWorkPolicy.REPLACE or APPEND if the new work parameters must supersede the currently executing task.
Source Context: Syncing latest local modifications to the server using a background worker.
Evidence: Worker executes with outdated parameters or doesn't execute at all because a previous stale worker holds the unique name lock.
