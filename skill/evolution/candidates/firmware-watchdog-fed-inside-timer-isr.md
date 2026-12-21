# Candidate: Firmware Watchdog Fed Inside Timer ISR
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Kicking the hardware watchdog timer inside an interrupt service routine masks hung application tasks because interrupts keep firing. Gate watchdog feeds on health flags updated by all critical worker tasks.
Source Context: Embedded RTOS reliability engineering
Evidence: Field unit stops responding to commands while watchdog never triggers a recovery reboot.
