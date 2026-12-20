# Candidate: Embedded Firmware Disabling Hardware Watchdog During Boot
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving the independent hardware watchdog disabled during slow peripheral initialization lets a hung I2C sensor or bus deadlock leave remote devices frozen permanently until physically power-cycled. Enable the watchdog early and gate periodic kicks on verified subsystem health checks.
Source Context: headless embedded firmware reliability
Evidence: Remote field nodes lock up indefinitely during transient sensor hangs when watchdogs initialize too late or remain off.
