# Candidate: Multi-device note sync conflicts silently drop edits without version history

Target: playbooks/knowledge-and-communication/learning-and-habits/pkm-and-second-brains.md
Rule: When a personal knowledge vault syncs across laptop and mobile without automated versioned backups, offline edits to the same note overwrite newer text or leave orphan conflict files. Enable local snapshot history before migrating sync tools and review a dedicated conflict folder during weekly maintenance.
Source Context: Personal digital note repository synchronized across desktop and mobile devices
Evidence: Reliability engineering principles emphasize maintaining independent recoverable backups and automated conflict checks to prevent silent data loss during state sync.
