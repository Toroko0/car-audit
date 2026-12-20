# Candidate: Watchdog Timer Fed Inside Idle Task Masks Frozen Control Loop
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Kicking a hardware watchdog timer unconditionally inside a low-priority timer interrupt or idle hook prevents automatic resets even when the main sensor or actuator control task deadlocks. Gate watchdog kicks on verified heartbeat flags from every critical task.
Source Context: Real-time embedded microcontroller fault-recovery architecture
Evidence: A deadlocked I2C sensor task leaves actuators frozen while the hardware watchdog continues being fed by an unrelated timer ISR.
