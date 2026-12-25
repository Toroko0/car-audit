# Candidate: Remote Firewall Rule Commit Without Auto-Rollback Timer

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Applying stateful firewall or VLAN trunk changes remotely without a timed rollback window locks out SSH and web management on a single typo. Stage rule changes under a confirm-commit timer so connectivity reverts automatically if management ping fails.
Source Context: Home lab router configuration and segmented local network administration
Evidence: Network reliability practices prescribe dead-man rollback timers before modifying remote management access rules
