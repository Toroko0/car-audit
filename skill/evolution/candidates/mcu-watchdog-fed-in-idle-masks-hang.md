# Candidate: Running Watchdog Timers Fed Inside Idle Tasks Masks Deadlocks
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Kicking a hardware watchdog timer from a single low-priority background thread allows high-priority control tasks to hang permanently while the watchdog happily stays fed. Require every critical task to report an individual heartbeat flag checked by a supervisor before resetting the watchdog.
Source Context: safety-critical embedded firmware
Evidence: A stalled sensor-acquisition task remained undetected for hours because the unrelated idle loop continued resetting the watchdog.
