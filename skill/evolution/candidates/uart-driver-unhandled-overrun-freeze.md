# Candidate: UART Driver Freezing After Unhandled Overrun Flag
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Handling only receive-ready bits inside UART interrupts lets one bursty line error stall future serial reception permanently. Check and clear overrun, framing, and parity flags on every ISR entry.
Source Context: Embedded microcontroller serial driver code
Evidence: Telemetry port goes silent in the field after a brief radio boot burst.
