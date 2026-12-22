# Candidate: Acquiring Blocking Mutexes Inside an RTOS ISR Deadlocks the Kernel
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Calling a standard blocking mutex or delay API from an interrupt service routine stalls the scheduler or faults the processor because ISRs cannot sleep. Use non-blocking FromISR queue or semaphore primitives and defer heavy processing to a high-priority task.
Source Context: real-time embedded firmware development
Evidence: Taking a regular mutex inside a timer interrupt handler triggered an immediate kernel assertion under interrupt contention.
