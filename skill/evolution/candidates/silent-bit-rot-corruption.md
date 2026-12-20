# Candidate: Silent Bit Rot Corruption
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Relying strictly on RAID mirroring for long-term magnetic storage backups without active scrubbing allows silent data corruption (bit rot) to mirror to the backup disk. Fix: Use a checksum-aware file system (like ZFS or BTRFS) that periodically scrubs and heals corrupted sectors against valid parity before mirroring.
Source Context: restoring a critical historical database dump from a 3-year-old cold storage HDD.
Evidence: The backup restoration fails because a single flipped bit in the archive header was silently mirrored across the RAID 1 array over time.
