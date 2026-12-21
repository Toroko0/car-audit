# Candidate: Hardware Watchdog Fed Inside Idle Task Masks Deadlocks
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Never feed the hardware watchdog timer directly inside an unconditional idle task or timer interrupt. Require every critical worker task to check in a health bit before refreshing the watchdog so a deadlocked control task triggers a real recovery reset.
Source Context: Embedded microcontroller firmware running multiple real-time tasks under an RTOS
Evidence: A stalled sensor-acquisition task stopped updating motor commands while the timer ISR kept kicking the watchdog; switching to a multi-task health bitmask check ensured the device reset safely on task deadlock.
