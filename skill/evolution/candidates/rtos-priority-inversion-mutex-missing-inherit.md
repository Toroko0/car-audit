# Candidate: Unbounded Priority Inversion on RTOS Binary Semaphore
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Guarding shared hardware resources with a plain binary semaphore instead of a priority-inheriting mutex lets a medium-priority task preempt the lock holder and starve a high-priority control task indefinitely. Use mutexes with priority inheritance for all cross-priority critical sections.
Source Context: real-time embedded firmware scheduler
Evidence: A high-priority sensor loop misses deadlines whenever a medium-priority logging task preempts a low-priority bus owner holding a non-inheriting semaphore.
