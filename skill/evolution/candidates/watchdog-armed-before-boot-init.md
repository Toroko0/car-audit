# Candidate: Watchdog Timer Enabled Before Boot Self-Test Finishes
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Starting a short watchdog timeout prior to variable-length flash recovery or wireless pairing triggers continuous cold-boot reset loops. Feed during boot phases or arm tight timeouts after init completes.
Source Context: Embedded firmware startup sequence safety
Evidence: Field devices brick in a reboot loop right after a firmware update triggers extra flash checks.
