# Candidate: Embedded ISR Calling Blocking Printf Logs
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Running UART printf formatting straight inside interrupt service routines stretches execution latency and deadlocks mutex-protected drivers. Push compact event structs into a lock-free ring buffer logged by a low-priority task.
Source Context: Embedded microcontroller interrupt hygiene
Evidence: Button bounce burst triggers missed timer ticks and stalls serial debug output.
