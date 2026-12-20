# Candidate: Cloud Folder Sync Mistaken for Immutable Backup Copies
Target: playbooks/health-and-lifestyle/personal-ops/digital-declutter-and-backups.md
Rule: Treating two-way cloud drive synchronization as a complete backup mirrors accidental deletions and file corruption instantaneously across every connected device. Pair cloud sync with versioned offline or immutable backups following the 3-2-1 rule and test restores periodically.
Source Context: Personal laptop file protection and backup hygiene routine
Evidence: Deleting an archive folder locally propagates immediately to the cloud mirror with zero offline snapshot available after the retention window expires.
