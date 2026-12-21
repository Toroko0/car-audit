# Candidate: RTOS Priority Inversion Missing Mutex Inheritance
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Guarding shared buses with non-inheriting semaphores allows unrelated medium-priority tasks to preempt low-priority lock holders and starve urgent control loops. Use priority-inheritance mutexes for shared hardware resources.
Source Context: Real-time embedded RTOS firmware architecture
Evidence: High-priority motor loop misses deadlines intermittently during heavy logging bursts.
