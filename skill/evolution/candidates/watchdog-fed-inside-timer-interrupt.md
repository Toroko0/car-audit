# Candidate: Watchdog Fed Inside Timer Interrupt
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Kicking the hardware watchdog timer inside a periodic ISR masks deadlocked main application loops because interrupts continue firing even when worker threads hang; feed the watchdog only after all critical tasks report fresh heartbeat flags.
Source Context: Embedded safety microcontroller watchdog architecture
Evidence: A deadlocked sensor state machine hung silently for hours while a timer interrupt kept resetting the watchdog counter.
