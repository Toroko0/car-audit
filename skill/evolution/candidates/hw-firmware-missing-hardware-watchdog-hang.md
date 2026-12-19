# Candidate: Unattended Firmware Missing Hardware Watchdog
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Deploying unattended embedded firmware without an enabled hardware watchdog timer leaves remote devices permanently frozen after rare I2C bus lockups or EMI faults. Enable an independent hardware watchdog fed only when all critical tasks complete healthy iterations.
Source Context: Remote embedded microcontroller firmware
Evidence: Fielded sensor nodes stay offline indefinitely until manually power-cycled when software hangs without a watchdog
