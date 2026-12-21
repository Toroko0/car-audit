# Candidate: Embedded Firmware Uses Blocking Delays Inside High-Priority Loops
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Replace busy-wait millisecond delays inside real-time tasks with non-blocking RTOS timers or event queues so lower-priority communications and safety checks stay responsive. Blocking loops starve watchdogs and drop incoming serial frames.
Source Context: Sensor controller polling an actuator with a 500 ms busy-wait loop inside its main task
Evidence: Serial commands timed out during actuator movement cycles; migrating to event-driven timers restored immediate command responsiveness.
