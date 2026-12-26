# Candidate: Watchdog Timer Fed Inside Timer Interrupt
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When a firmware watchdog is kicked from a periodic timer interrupt, a frozen main loop never triggers a reset; feed the watchdog only in the main task after every monitored subsystem sets its alive flag.
Source Context: Embedded controller field outage where network task hung indefinitely while device appeared powered
Evidence: Main loop deadlocked on a mutex for hours without rebooting because the timer ISR kept resetting the watchdog counter.
