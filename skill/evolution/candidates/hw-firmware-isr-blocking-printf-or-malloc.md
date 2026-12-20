# Candidate: Blocking Calls or Heap Allocation Inside Hardware ISRs
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Invoking printf, dynamic heap allocation, or blocking mutexes inside an interrupt service routine deadlocks the RTOS scheduler and breaks real-time timing. Keep ISRs minimal and defer processing to a worker task via a lock-free queue.
Source Context: Real-time embedded firmware development
Evidence: Systems hard-fault or drop peripheral interrupts when UART logging is called from inside an ISR
